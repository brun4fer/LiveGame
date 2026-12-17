/** Retry transient replay uploads without interrupting camera capture. */
export async function retryReplayUpload<T>(operation: (attempt: number) => Promise<T>, options?: { wait?: (milliseconds: number) => Promise<void>; delays?: number[] }): Promise<T> {
  const delays = options?.delays ?? [1000, 3000];
  const wait = options?.wait ?? ((milliseconds) => new Promise<void>((resolve) => setTimeout(resolve, milliseconds)));
  for (let attempt = 0; ; attempt += 1) {
    try { return await operation(attempt); }
    catch (error) {
      if (attempt >= delays.length) throw error;
      await wait(delays[attempt]);
    }
  }
}
