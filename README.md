# TOON Experiment

This repository contains source code and resources of the YouTube video: [Let's Talk About TOON(Token-Oriented Object Notation)](https://youtu.be/9PsPoNTDbX0)

<a href="https://youtu.be/9PsPoNTDbX0" target="_blank">
   <img src="assets/header.png" alt="TOON Experiment" width="400"/>
</a>

## Overview

**TOON**: Token-Oriented Object Notation

TOON is a compact, human-readable, schema-aware JSON for LLM prompts. Spec, benchmarks, TypeScript SDK.

It saves the token usage for LLMs by reducing the verbosity of traditional JSON while maintaining structure and readability.

## Example:

Traditional JSON:

```json
{
  "fruits": [
    { "id": 1, "name": "Apple", "color": "red" },
    { "id": 2, "name": "Banana", "color": "yellow" },
    { "id": 3, "name": "Grapes", "color": "purple" }
  ]
}
```

TOON Representation:

```toon
fruits[3]{id,name,color}:
  1,Apple,red
  2,Banana,yellow
  3,Grapes,purple
```

## Setps to run the code

1. Clone the repository
2. Install dependencies
3. Add your OpenAI API key in the .env file
4. Run `npm run test` to see TOON in action

To know more about TOON, please visit the official GitHub repository: https://github.com/toon-format/toon
