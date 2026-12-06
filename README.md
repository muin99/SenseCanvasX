# SenseCanvas X

Education Without Barriers. Aethermind 2026 Edtech Round 1 frontend prototype.

SenseCanvas X is designed for learners with disabilities to find, study, and verify educational resources independently. The overview offers four starting paths for guests. Open a coordinate table with a keyboard or screen reader, start with text study notes, search by typing, or open a plain-language explanation. Learners can combine display and format preferences in Access settings.

SenseCanvas X supports [UN SDG Target 4.5](https://sdgs.un.org/goals/goal4) by improving access to digital STEM education for learners with disabilities.

## Run locally

Requires Node.js and npm. On Windows PowerShell, use `npm.cmd` in place of `npm` if script execution is restricted.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. For a static deployment, run `npm run build` and publish the `out/` directory. To preview this exact output locally, serve that directory with any static file server.

## Walkthrough

1. Open the profile button, preview registration, and pick larger text, high contrast, data table first, or text-first video. Guest access starts immediately.
2. In Graph Lab, explore the example quadratic with the keyboard slider or data table. Play the audio trace to hear how its height changes.
3. Search for `calculus` in the sample library, open Video Studio, and switch to study notes. The video source opens on YouTube.
4. Open Research Desk, switch reading level, open the original paper, and save the resource. Study Assistant shows prewritten sample answers with source links.

This static export uses local fixtures and browser-local storage for the display name, preferences, and bookmarks. Profile screens demonstrate navigation without collecting credentials. The UI uses the browser's built-in speech synthesis and Web Audio for the graph. It does not initiate voice capture, identify disabilities, or call external APIs. The proposed video, search, and AI integrations are documented for the official build window.

## Documents

First-visit guided setup offers optional visual and audio samples and lets learners confirm combined preferences. The study assistant includes a scripted preview of the planned evidence workflow. The design draws on the reference project’s needs-based onboarding, shared lesson blocks, and human review of uncertain chart extraction. [Reference repository](https://github.com/mdshihabshahriar/SenseCanvasX)

- [Product research and technology decisions](docs/research.md)
- [Build, validation, and submission plan](docs/build-plan.md)
- [Seven-slide preliminary pitch PDF](docs/round-1-pitch.pdf)
- [Editable pitch source](docs/round-1-pitch.html)
- [Three-minute video script](docs/video-script.md)

## Tool disclosure

OpenAI Codex assisted with research, code, documentation, and the authored demo fixtures. The frontend uses Next.js, React, and Lucide. Verification and document tooling included Microsoft Edge, Playwright, axe-core, and pdf-parse. The graph illustration is rendered from the sample data. No fully AI-generated images or videos are included. External reference links include 3Blue1Brown on YouTube and the ChartQA paper on arXiv.

For the separately delivered Round 1 pitch video, OpenAI Codex assisted with scripting and production. Microsoft Edge's Neerja Neural voice synthesized the final narration. Playwright captured the prototype, and FFmpeg assembled the MP4 and captions. Visuals include original diagrams and illustrative stock photos, credited on screen. [Roxanne Minnish / Pexels](https://www.pexels.com/photo/woman-wearing-blue-headphones-studying-on-her-laptop-7976775/) · [Pavel Danilyuk / Pexels](https://www.pexels.com/photo/a-woman-using-a-laptop-and-a-headphones-7120886/)

## License

MIT. See [LICENSE](LICENSE).
# SenseCanvasX
