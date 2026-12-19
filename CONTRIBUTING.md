# Contributing to Infinity

The project is being prepared for contributions. Feedback and issue reports are welcome. Please hold code and media submissions until [contribution terms](LICENSING.md) are published.

## How work will be assigned

1. Find an unassigned issue labeled `ready`. Check the allowed paths, intended behavior and required evidence.
2. Ask for assignment. The maintainer records the assignee on the issue. Only start when assigned.
3. Work on a branch. Run `npm test` and the check named in the issue. Keep results reproducible from a clean checkout.
4. Have a person review the submission, identify outside sources and describe any AI assistance. Submit one pull request linked to the issue.
5. A maintainer verifies the evidence and reviews the result. A passing check alone cannot authorize a merge.

## What counts as evidence

For a simulation change, give a starting state, the intervention and the observable outcome. Include a comparison where the intervention never happened. For a visual change, use matched views and report performance on the same device. For documentation, run the instructions and check the links.

A verified reproduction earns credit even when someone else fixes it. A merged change earns contributor credit. A change is marked shipped only when a released build includes it. Do not put private information, proprietary material or security reports in an issue.
