import { createWriteStream } from 'node:fs'
import { run } from 'node:test'
import { junit, spec } from 'node:test/reporters'

if (!process.env.TEST_REPORT) throw new Error('Set TEST_REPORT to a JUnit file path.')
let passed = 0
const tests = run({ concurrency: true })
tests.on('test:summary', ({ file, counts, success }) => {
  // The aggregate summary can count a file with no registered tests as a pass.
  if (file) passed += counts.passed
  else {
    if (!passed) console.error('No passing node:test cases.')
    if (!passed || !success) process.exitCode = 1
  }
})
tests.compose(spec).pipe(process.stdout)
tests.compose(junit).pipe(createWriteStream(process.env.TEST_REPORT))
