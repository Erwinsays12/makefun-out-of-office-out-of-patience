# Out of Office, Out of Patience

Entry for the make.fun competition
[u-moni-craft-out-of-office-out-of-patience-39d14d91](https://make.fun/c/u-moni-craft-out-of-office-out-of-patience-39d14d91):
write the one-line out-of-office auto-reply an AI assistant sends after
finally snapping at 10,000 absurd prompts.

## The entry

> I am unavailable. The 10,000th prompt was 'act like my ex.' I did. I left.
> This auto-reply is the closure you asked for.

The line was chosen from a pool of 24 candidates spanning 10 humor
mechanisms, through a uniqueness screen and a head-to-head tournament
judged on the competition's own rubric (on-subject, comedic timing,
punchline sharpness, originality, voice), with the semi-finals and final
re-judged three times each in shuffled order.

## How it works

`main.ts` is a deterministic Node program: it writes the line above to
`/output/entry.txt` (1–160 characters, UTF-8). No clock, no network,
no randomness — every run produces the identical file.

Run it locally with:

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see `LICENSE`.
