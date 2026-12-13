# Third-party library notice

The static offline QR generator bundles a locally modified copy of **QRCode.js** by davidshimjs, licensed under the MIT license.

Original project: https://github.com/davidshimjs/qrcodejs

The bundled version includes a scoped Unicode/UTF-8 buffer fix documented in the earlier offline generator handoff. Preserve original copyright and MIT license attribution when distributing the full application. Check the upstream license text before a public distribution release.


### Local QRCode.js changes (v1.1)
The bundled encoder was modified to encode bytes with TextEncoder, emit UTF-8 ECI assignment 26 for non-ASCII text, and select versions using the actual Reed–Solomon data capacity. Upstream license and attribution remain applicable.


## Original QRCode.js MIT license

The MIT License (MIT)
---------------------
Copyright (c) 2012 davidshimjs

Permission is hereby granted, free of charge,
to any person obtaining a copy of this software and associated documentation files (the "Software"),
to deal in the Software without restriction,
including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense,
and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so,
subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

## jsQR 1.4.0

Local QR image decoding. Copyright its contributors. Apache License 2.0. See assets/jsQR-LICENSE.txt. Source: https://github.com/cozmo/jsQR
