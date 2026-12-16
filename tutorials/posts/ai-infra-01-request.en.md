## From request arrival to the first token

Streaming exposes two distinct waits. How long does it take for the first token (a unit of text processed by the model) to arrive? Once it arrives, how much time passes between successive output tokens?

The service tokenizes the input and queues the request. During **prefill**, the model processes known input positions in parallel within each layer. A causal mask lets each position attend only to itself and earlier positions. The output at the final input position determines the distribution for the first generated token. Time to first token therefore includes queueing and input processing.

During **decoding**, the model appends the selected token and predicts the next one. Each step depends on the preceding output. A server can nevertheless batch the next steps of independent requests to generate more tokens per second across the device.

## When memory bandwidth limits generation

A dense model with seven billion parameters stored at two bytes each needs about 14 GB for weights alone. Suppose one decoding step reads 14 GB of weights from device memory at an available bandwidth of 1 TB/s. Moving those weights would take about 14 ms under ideal conditions. This estimate leaves out attention caches, scheduling and communication.

When several tokens use the same weights in a batch, each byte fetched can support more arithmetic. **Arithmetic intensity** measures operations per byte transferred. For a GPU matrix multiplication, weight reuse helps determine whether compute throughput or memory bandwidth sets the limit. CUDA provides a programming platform for NVIDIA GPUs. Kernel fusion can reduce memory traffic: for example, adding a bias before writing a matrix product back to memory avoids writing and rereading the intermediate result.

## What the KV cache saves and what it costs

Attention at a new position needs keys and values from earlier positions. The **key–value (KV) cache** retains them at each layer so the model only needs to compute and append the new entries. It still has to access earlier entries. Longer sequences occupy more cache space, and concurrent requests can exhaust the memory left after loading model weights.

PagedAttention divides each sequence’s cache into logical blocks mapped to available physical blocks. A completed request releases blocks for reuse. Continuous batching addresses scheduling: requests can leave or join between generation steps, allowing the server to reuse slots as soon as they become available.

## When to use multiple GPUs

| Goal | Approach | Cost |
| --- | --- | --- |
| Process more training examples at once | Data parallelism assigns different samples to model replicas | Gradients must be synchronized |
| Split a large layer or fit a model across devices | Tensor parallelism partitions matrices within layers | Exchanging partial results can add critical-path latency |
| Place different layers on different devices | Pipeline parallelism sends microbatches through successive stages | Uneven stage times or too few microbatches leave devices idle |

NVLink is a high-speed GPU interconnect. When adding a device, compare the local compute time saved with the time spent exchanging data. If the model already fits on one GPU, running independent replicas provides another throughput baseline.

## Benchmark: prompt length and concurrency

We ran Qwen2.5-Coder-7B with Q4_K_M weights on an RTX 3090 (24 GiB) using llama.cpp build 13171. The local server had four parallel slots and a total context of 8192 tokens. We sampled token IDs from English color words using fixed random seeds and submitted them directly to the native completion endpoint, bypassing client-side tokenization. Temperature was zero, prompt reuse was disabled and early termination was suppressed. Server counters confirmed each input length, and each client stream returned exactly 64 tokens.

After one warm-up, we shuffled the four conditions within each of five rounds. Concurrent clients started at a shared barrier. Time to first token (TTFT) runs from request submission to the first output token received. Mean output interval is the time between the first and last token divided by 63. Batch throughput divides total output tokens by elapsed time from the first submission to the last completion, including prefill.

| Input tokens | Concurrent requests | TTFT (ms) | Output interval (ms/token) | Batch throughput (tokens/s) | Peak device memory (MiB) |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 128 | 1 | 53.2 | 7.65 | 118.1 | 10919 |
| 1024 | 1 | 198.8 | 7.70 | 89.8 | 10914 |
| 128 | 2 | 70.1 | 8.56 | 208.9 | 10910 |
| 128 | 4 | 119.7 | 9.58 | 348.4 | 10919 |

For latency and output interval, we took the median across requests within each batch, then the median across five rounds. Throughput is the five-round median. The memory column gives the largest device-wide reading sampled every 100 ms across all rounds. It includes desktop and other processes, so it cannot isolate the incremental KV-cache cost of one request.

<img src="tutorials/assets/ai-infra-01/benchmark.svg" alt="Single-request first-token latency at two prompt lengths, and batch throughput at three concurrency levels for 128-token inputs." style="max-width:100%;height:auto">

**Figure 1.** The left panel holds concurrency at one. The right panel holds input length at 128 tokens. Each point is one round, black lines mark medians, and horizontal offsets separate repeated measurements. [High-resolution PNG](tutorials/assets/ai-infra-01/benchmark.png) · [Per-request data (CSV)](tutorials/assets/ai-infra-01/runs.csv)

**Most of the extra wait for longer inputs came before the first token.** Increasing the input from 128 to 1024 tokens added about 146 ms to TTFT. The subsequent mean output interval changed by only 0.05 ms. This is consistent with greater prefill work, though client-side timing also includes transport and scheduling.

**Concurrency increased total output while slowing each stream.** At 128 input tokens, four concurrent requests delivered 2.95 times the single-request throughput. Typical TTFT increased from 53.2 to 119.7 ms and the output interval rose from 7.65 to 9.58 ms. These measurements describe this configuration. Server queueing time was not recorded separately.

## Sources

This note draws on three video talks and accompanying reading lists. The 14 ms bandwidth example is a theoretical estimate. Figure 1 and the table report measurements from the local benchmark.

- Hardware and systems: [Operators, CUDA and NVLink](https://www.xiaohongshu.com/explore/6b15507700000000130097e5) and [An AI infrastructure overview](https://www.xiaohongshu.com/explore/6aeefb520000000015014f15).
- Practice and further reading: [Choosing an open-source project](https://www.xiaohongshu.com/explore/6ad22b19000000000a023c39), [reading list](https://www.xiaohongshu.com/explore/67836d81000000001800f8b5) and [introductory projects](https://www.xiaohongshu.com/explore/679337ba00000000180186e5).
