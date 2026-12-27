// A failed Python setup must not fail `npm install`; the user can retry it.
if (!require('./scripts/setup-ml').main()) {
  console.error('[VisionixAI] Fix the problem above, then run: visionix setup-ml');
}
