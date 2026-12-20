# Public OpenAPI comparison runs

Each row compares two pinned revisions with the local CLI. Counts are rule matches, not confirmed compatibility breaks. A zero means no changes matched the implemented rules. No upstream repositories were modified.

| Specification | Before | After | Old total | New total | Breaking | Additive | Warnings |
|---|---|---|---:|---:|---:|---:|---:|
| openai/openai-openapi | [9666dda](https://github.com/openai/openai-openapi/blob/9666dda199a205349098093e5f666fbc8314821a/openapi.yaml) | [a87fd4c](https://github.com/openai/openai-openapi/blob/a87fd4c77133a1d3142804403c8c277d9bfe85e4/openapi.yaml) | 435 | 6 | 0 | 6 | 0 |
| resend/resend-openapi | [a00756b](https://github.com/resend/resend-openapi/blob/a00756b428933c61661c1fd20dbe1c3edc142cb8/resend.yaml) | [64147f5](https://github.com/resend/resend-openapi/blob/64147f55324be58965ed68581688f24832cff154/resend.yaml) | 178 | 0 | 0 | 0 | 0 |
| twilio/twilio-oai | [6891362](https://github.com/twilio/twilio-oai/blob/6891362428239e2b29339718ffb7bd9fb86ff9cb/spec/json/twilio_api_v2010.json) | [67eef84](https://github.com/twilio/twilio-oai/blob/67eef840d6932e4cb5f6f43db59cda2bbfcd82bf/spec/json/twilio_api_v2010.json) | 1 | 1 | 0 | 1 | 0 |
| swagger-api/swagger-petstore | [86a9c7e](https://github.com/swagger-api/swagger-petstore/blob/86a9c7ee6b97467e8c11b9835507db2e77812b97/src/main/resources/openapi.yaml) | [5cb909f](https://github.com/swagger-api/swagger-petstore/blob/5cb909fc7780bc708151bce0014939acba8b212a/src/main/resources/openapi.yaml) | 0 | 0 | 0 | 0 | 0 |
| github/rest-api-description | [c7a7f51](https://github.com/github/rest-api-description/blob/c7a7f51460551664a2321b74893f51a455648452/descriptions/api.github.com/api.github.com.json) | [26817cb](https://github.com/github/rest-api-description/blob/26817cbfa03e1800bb2f5b225023d5b60201b951/descriptions/api.github.com/api.github.com.json) | 0 | 0 | 0 | 0 | 0 |

Reproduce with `node src/cli.mjs analyze --old old.yaml --new new.yaml --json report.json` after saving each pair of linked raw files. Use the original file extension. The old totals used the parent revision of this fix. The new comparator treats type arrays as sets and still flags removed members.
