# Third-Party Notices

This file records third-party open-source material that corresponds to parts of this repository, and the notice that applies
to it. It does not change the license of CK-UI's own code, which is in [LICENSE](LICENSE).

## AlignUI Next.js TypeScript Starter

- Source: https://github.com/alignui/alignui-nextjs-typescript-starter
- Version compared: commit `f37bd913a058ceca39d5bfc2369ec420018e5716` (2025-02-16)
- License: MIT
- Copyright: Copyright (c) 2024 Doğukan Çavuş

This notice covers only the MIT-licensed repository above. It does not cover AlignUI Pro or any other commercial AlignUI
product, which are not licensed under these terms.

### Design values that correspond

CK-UI writes sizes in `px`, the starter in `rem`. The starter's values are in its `tailwind.config.ts`.

| CK-UI value | Starter value | Correspondence |
| --- | --- | --- |
| Shadow `x-small` | `regular-xs` | Identical |
| Shadow `regular` | `regular-sm` | Identical |
| Shadow `medium` | `regular-md` | Identical |
| Radii `10` and `20` | `10` and `20` | Identical (10px and 20px) |
| Type scale: the 24 `size-*` utilities | `texts` | 22 have the same font size, line height, letter spacing and weight as a starter style; `size-h1` differs in weight and `size-h6` in letter spacing |

These files contain the values, and each carries the notice below as a comment:

- `styles/tailwind-v4.css`
- `styles/ck-ui.tailwind-preset.js`
- `examples/nextjs/app/globals.css`
- `examples/vite/src/index.css`

The values are listed because they correspond, as a precaution; the list is not a statement that they were copied. The
notice applies to them to the extent that they come from the starter.

### License text

```text
MIT License

Copyright (c) 2024 Doğukan Çavuş

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
