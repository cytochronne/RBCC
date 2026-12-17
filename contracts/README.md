# GateMate V2 API contracts (draft)

- [Architecture / decisions](../doc/journey_v2_architecture.md)
- [OpenAPI 3.1](journey-v2.openapi.json): proposed, not deployed.
- [Create input](examples/journey-create.json), [candidate response](examples/candidates.json)
- [Journey view](examples/journey-view.json), [accept command](examples/accept-command.json)
- [Indoor map subset](examples/indoor-map.json): route-specific test fixture; not a complete graph; not calibrated for 3D.

Examples are synthetic. Indoor segment sequence is from existing PAJP baseline and simulator normal-day data. Outdoor accessibility evidence is synthetic, never a real guarantee. No keys or real addresses included.

Verify with jsonschema installed in the dev environment:
```sh
python -m unittest discover -s tests -p 'test_journey_v2_contract.py' -v
```
Design validation only; no V2 HTTP routes in this change.
