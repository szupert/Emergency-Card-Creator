# Third-party library notice

The static offline QR generator bundles a locally modified copy of **QRCode.js** by davidshimjs, licensed under the MIT license.

Original project: https://github.com/davidshimjs/qrcodejs

The bundled version includes a scoped Unicode/UTF-8 buffer fix documented in the earlier offline generator handoff. Preserve original copyright and MIT license attribution when distributing the full application. Check the upstream license text before a public distribution release.


### Local QRCode.js changes (v1.1)
The bundled encoder was modified to encode bytes with TextEncoder, emit UTF-8 ECI assignment 26 for non-ASCII text, and select versions using the actual Reed–Solomon data capacity. Upstream license and attribution remain applicable.
