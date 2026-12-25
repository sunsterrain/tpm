// Shares a list of work between several workers, for the checks that run more than one browser page at once.

// Reads `--jobs=N` from the command line. A misspelt number stops the check instead of being ignored.
export function jobsOption(standard) {
  const option = process.argv.slice(2).find((arg) => arg.startsWith("--jobs"));
  if (!option) return standard;
  const jobs = Number(option.slice("--jobs=".length));
  if (option.startsWith("--jobs=") && Number.isInteger(jobs) && jobs >= 1 && jobs <= 32) return jobs;
  console.error(`${option}: write it as --jobs=4, with a number from 1 to 32`);
  process.exit(1);
}

// Starts `jobs` workers. Each takes the next item as soon as it has finished one, so a slow item holds up
// one worker only. `work(item, worker)` gets the number of its worker. The results keep the order of the items.
export async function shareWork(items, jobs, work) {
  const results = [];
  let next = 0;
  const worker = async (number) => {
    while (next < items.length) {
      const index = next++;
      results[index] = await work(items[index], number);
    }
  };
  await Promise.all(Array.from({ length: Math.min(jobs, items.length) }, (_, number) => worker(number)));
  return results;
}
