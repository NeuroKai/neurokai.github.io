# NeuroKai Audio Lab

[Open Audio Lab](https://neurokai.github.io/audio-lab/) · [Exemplo em português](https://neurokai.github.io/audio-lab/?demo=1#pt) · [Ejemplo en español](https://neurokai.github.io/audio-lab/?demo=1#es)

**Does a vocal get quieter in mono?** Start with the [silent example](https://neurokai.github.io/audio-lab/?demo=1#en). At 0:39 the whole mix loses 8.4 dB when summed to mono. This is an illustrative report. The number cannot tell you which instrument changed.

1. Choose **Check my mix** and open a stereo recording you own or have permission to use. Start playback. Click a timestamp to seek near a flagged moment.
2. Toggle **Mono** and listen to a specific part. If it fades, bypass stereo widening on that part in your session and compare again.
3. Add a second mix exported from the same start. **Match A/B** attenuates the louder version for playback when both have measurable integrated loudness. It leaves both files unchanged.

## What the numbers mean

The browser decodes mono or stereo to 48 kHz for analysis. Files are limited to 5 minutes and 90 MB each. Codec support depends on the browser. Loudness and peak estimates use [ITU-R BS.1770-5](https://www.itu.int/rec/R-REC-BS.1770/en) weighting, gating and 4× peak interpolation. See [meter.js](meter.js) for thresholds. These are listening cues. They cannot certify delivery or recover missing audio.

Audio stays on your device. **Copy example link** always shares the same fictional example in the current language. **Copy for AI** instead puts a prompt and the measured values on your clipboard. Review them before pasting elsewhere. The JSON report excludes the filename and audio.

## Reproduce and contribute

From the repository root, run these checks with Node.js. No audio files or downloads are required.

```sh
node --check audio-lab/app.js
node .github/tests/audio-lab.cjs
```

The fixture reverses the right channel at 0.5 seconds. Expect a mono flag at 0.5 seconds and no flag for identical channels.

Open the [numeric example](https://neurokai.github.io/audio-lab/?demo=1#pt) and switch languages without closing it. The tab title should follow the selected language. Check the mono loss, timestamp and correlation in the details. Expect `8,4 dB`, `0:39,0` and `0,540` in Portuguese and Spanish, and `8.4 dB`, `0:39.0` and `0.540` in English. The JSON report should stay identical. Close the example to return to the file chooser.

[Report a reproducible problem](https://github.com/NeuroKai/neurokai.github.io/issues/new). Include language, browser, steps and expected behavior. Use synthetic examples only. Omit private audio, names, file paths and unreleased metadata.
