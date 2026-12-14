window.BENCHMARK_DATA = {
  "lastUpdate": 1797218355186,
  "repoUrl": "https://github.com/inful/mdid",
  "entries": {
    "mdid Go Benchmarks": [
      {
        "commit": {
          "author": {
            "email": "inful@users.noreply.github.com",
            "name": "Jone Marius Vignes",
            "username": "inful"
          },
          "committer": {
            "email": "inful@users.noreply.github.com",
            "name": "Jone Marius Vignes",
            "username": "inful"
          },
          "distinct": true,
          "id": "162dd684e06564a25709dbcd43e52a9cdf51ef05",
          "message": "chore: enable dependabot updates",
          "timestamp": "2026-03-15T00:54:18Z",
          "tree_id": "94fb333a692ee7f76093a1f500f8fb8706069d24",
          "url": "https://github.com/inful/mdid/commit/162dd684e06564a25709dbcd43e52a9cdf51ef05"
        },
        "date": 1773536079661,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkParseMarkdown",
            "value": 60.01,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "19818541 times\n4 procs"
          },
          {
            "name": "BenchmarkParseMarkdown - ns/op",
            "value": 60.01,
            "unit": "ns/op",
            "extra": "19818541 times\n4 procs"
          },
          {
            "name": "BenchmarkParseMarkdown - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "19818541 times\n4 procs"
          },
          {
            "name": "BenchmarkParseMarkdown - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "19818541 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID",
            "value": 215.9,
            "unit": "ns/op\t      64 B/op\t       2 allocs/op",
            "extra": "5526646 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 215.9,
            "unit": "ns/op",
            "extra": "5526646 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "5526646 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "5526646 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 478,
            "unit": "ns/op\t     352 B/op\t       4 allocs/op",
            "extra": "2506915 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 478,
            "unit": "ns/op",
            "extra": "2506915 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 352,
            "unit": "B/op",
            "extra": "2506915 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 4,
            "unit": "allocs/op",
            "extra": "2506915 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 120,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "10010976 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 120,
            "unit": "ns/op",
            "extra": "10010976 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "10010976 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "10010976 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "inful@users.noreply.github.com",
            "name": "Jone Marius Vignes",
            "username": "inful"
          },
          "committer": {
            "email": "inful@users.noreply.github.com",
            "name": "Jone Marius Vignes",
            "username": "inful"
          },
          "distinct": true,
          "id": "a3df24040fefcccd6303eaac03199417a253f910",
          "message": "perf: reduce allocations in ProcessContent add-uid path",
          "timestamp": "2026-03-15T01:00:34Z",
          "tree_id": "8afa351cd49fc5efb09b7df6f7fcab202d66d83c",
          "url": "https://github.com/inful/mdid/commit/a3df24040fefcccd6303eaac03199417a253f910"
        },
        "date": 1773536457877,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkParseMarkdown",
            "value": 54.26,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "22182487 times\n4 procs"
          },
          {
            "name": "BenchmarkParseMarkdown - ns/op",
            "value": 54.26,
            "unit": "ns/op",
            "extra": "22182487 times\n4 procs"
          },
          {
            "name": "BenchmarkParseMarkdown - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "22182487 times\n4 procs"
          },
          {
            "name": "BenchmarkParseMarkdown - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "22182487 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID",
            "value": 178.6,
            "unit": "ns/op\t      64 B/op\t       2 allocs/op",
            "extra": "6709544 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 178.6,
            "unit": "ns/op",
            "extra": "6709544 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "6709544 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "6709544 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 371.9,
            "unit": "ns/op\t     240 B/op\t       3 allocs/op",
            "extra": "3230835 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 371.9,
            "unit": "ns/op",
            "extra": "3230835 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 240,
            "unit": "B/op",
            "extra": "3230835 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "3230835 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 102.3,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "11742808 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 102.3,
            "unit": "ns/op",
            "extra": "11742808 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "11742808 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "11742808 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "73816+inful@users.noreply.github.com",
            "name": "Jone Marius Vignes",
            "username": "inful"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2a2853c53ecd952f62b4b354592b4636d767cf5e",
          "message": "Merge pull request #1 from inful/dependabot/github_actions/goreleaser/goreleaser-action-7\n\nchore(deps): bump goreleaser/goreleaser-action from 6 to 7",
          "timestamp": "2026-03-15T02:01:35+01:00",
          "tree_id": "329f87bc808986ad6caabe1d6c28062583a230cd",
          "url": "https://github.com/inful/mdid/commit/2a2853c53ecd952f62b4b354592b4636d767cf5e"
        },
        "date": 1773536516849,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkParseMarkdown",
            "value": 59.54,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "18237038 times\n4 procs"
          },
          {
            "name": "BenchmarkParseMarkdown - ns/op",
            "value": 59.54,
            "unit": "ns/op",
            "extra": "18237038 times\n4 procs"
          },
          {
            "name": "BenchmarkParseMarkdown - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "18237038 times\n4 procs"
          },
          {
            "name": "BenchmarkParseMarkdown - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "18237038 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID",
            "value": 181.7,
            "unit": "ns/op\t      64 B/op\t       2 allocs/op",
            "extra": "6594124 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 181.7,
            "unit": "ns/op",
            "extra": "6594124 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "6594124 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "6594124 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 379.1,
            "unit": "ns/op\t     240 B/op\t       3 allocs/op",
            "extra": "3186364 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 379.1,
            "unit": "ns/op",
            "extra": "3186364 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 240,
            "unit": "B/op",
            "extra": "3186364 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "3186364 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 102.8,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "11618901 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 102.8,
            "unit": "ns/op",
            "extra": "11618901 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "11618901 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "11618901 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "73816+inful@users.noreply.github.com",
            "name": "Jone Marius Vignes",
            "username": "inful"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2d8cf62bfffc3cb0629a0ef9946f19463db45d5c",
          "message": "Merge pull request #2 from inful/dependabot/github_actions/actions/cache-5\n\nchore(deps): bump actions/cache from 4 to 5",
          "timestamp": "2026-03-15T02:01:53+01:00",
          "tree_id": "5c0601212e55be1ee2dcb222d9c8593f7f60b531",
          "url": "https://github.com/inful/mdid/commit/2d8cf62bfffc3cb0629a0ef9946f19463db45d5c"
        },
        "date": 1773536534568,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkParseMarkdown",
            "value": 48.92,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "22664589 times\n4 procs"
          },
          {
            "name": "BenchmarkParseMarkdown - ns/op",
            "value": 48.92,
            "unit": "ns/op",
            "extra": "22664589 times\n4 procs"
          },
          {
            "name": "BenchmarkParseMarkdown - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "22664589 times\n4 procs"
          },
          {
            "name": "BenchmarkParseMarkdown - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "22664589 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID",
            "value": 215,
            "unit": "ns/op\t      64 B/op\t       2 allocs/op",
            "extra": "5561776 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 215,
            "unit": "ns/op",
            "extra": "5561776 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "5561776 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "5561776 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 410.2,
            "unit": "ns/op\t     240 B/op\t       3 allocs/op",
            "extra": "2928088 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 410.2,
            "unit": "ns/op",
            "extra": "2928088 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 240,
            "unit": "B/op",
            "extra": "2928088 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "2928088 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 120.2,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "9861258 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 120.2,
            "unit": "ns/op",
            "extra": "9861258 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "9861258 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "9861258 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "73816+inful@users.noreply.github.com",
            "name": "Jone Marius Vignes",
            "username": "inful"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1576b4fb0364b098eb9ca51ab1b2b029b87a49ce",
          "message": "Merge pull request #3 from inful/dependabot/github_actions/actions/setup-go-6\n\nchore(deps): bump actions/setup-go from 5 to 6",
          "timestamp": "2026-03-15T02:02:08+01:00",
          "tree_id": "ea4e6cd442aa62fb4acf64c634c740a30c31fda7",
          "url": "https://github.com/inful/mdid/commit/1576b4fb0364b098eb9ca51ab1b2b029b87a49ce"
        },
        "date": 1773536560185,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkParseMarkdown",
            "value": 48.6,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "24612388 times\n4 procs"
          },
          {
            "name": "BenchmarkParseMarkdown - ns/op",
            "value": 48.6,
            "unit": "ns/op",
            "extra": "24612388 times\n4 procs"
          },
          {
            "name": "BenchmarkParseMarkdown - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "24612388 times\n4 procs"
          },
          {
            "name": "BenchmarkParseMarkdown - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "24612388 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID",
            "value": 215,
            "unit": "ns/op\t      64 B/op\t       2 allocs/op",
            "extra": "5569524 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 215,
            "unit": "ns/op",
            "extra": "5569524 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "5569524 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "5569524 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 409.1,
            "unit": "ns/op\t     240 B/op\t       3 allocs/op",
            "extra": "2938803 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 409.1,
            "unit": "ns/op",
            "extra": "2938803 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 240,
            "unit": "B/op",
            "extra": "2938803 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "2938803 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 120.2,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "9851588 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 120.2,
            "unit": "ns/op",
            "extra": "9851588 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "9851588 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "9851588 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "73816+inful@users.noreply.github.com",
            "name": "Jone Marius Vignes",
            "username": "inful"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "22898decfdffe7c2c1b91a352ddc8634f32dd574",
          "message": "Merge pull request #4 from inful/dependabot/github_actions/actions/checkout-6\n\nchore(deps): bump actions/checkout from 4 to 6",
          "timestamp": "2026-03-15T02:04:10+01:00",
          "tree_id": "2e462bd16a718d82af644e77e0dab6c4e06fc849",
          "url": "https://github.com/inful/mdid/commit/22898decfdffe7c2c1b91a352ddc8634f32dd574"
        },
        "date": 1773536677585,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkParseMarkdown",
            "value": 49.92,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "24498667 times\n4 procs"
          },
          {
            "name": "BenchmarkParseMarkdown - ns/op",
            "value": 49.92,
            "unit": "ns/op",
            "extra": "24498667 times\n4 procs"
          },
          {
            "name": "BenchmarkParseMarkdown - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "24498667 times\n4 procs"
          },
          {
            "name": "BenchmarkParseMarkdown - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "24498667 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID",
            "value": 220.7,
            "unit": "ns/op\t      64 B/op\t       2 allocs/op",
            "extra": "5417002 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 220.7,
            "unit": "ns/op",
            "extra": "5417002 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "5417002 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "5417002 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 421.2,
            "unit": "ns/op\t     240 B/op\t       3 allocs/op",
            "extra": "2850849 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 421.2,
            "unit": "ns/op",
            "extra": "2850849 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 240,
            "unit": "B/op",
            "extra": "2850849 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "2850849 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 120.4,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "9745722 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 120.4,
            "unit": "ns/op",
            "extra": "9745722 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "9745722 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "9745722 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "inful@users.noreply.github.com",
            "name": "Jone Marius Vignes",
            "username": "inful"
          },
          "committer": {
            "email": "inful@users.noreply.github.com",
            "name": "Jone Marius Vignes",
            "username": "inful"
          },
          "distinct": true,
          "id": "95ac9b52e7ff3f99f167ccfd8d702ed81ca2f6ec",
          "message": "refactor: improve readability across docs, cli, and tests",
          "timestamp": "2026-03-15T12:32:29Z",
          "tree_id": "6970fca68ed72aa0ce6be69aaf71fc3c48bb477f",
          "url": "https://github.com/inful/mdid/commit/95ac9b52e7ff3f99f167ccfd8d702ed81ca2f6ec"
        },
        "date": 1773578022743,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkParseMarkdown",
            "value": 48.05,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "24982993 times\n4 procs"
          },
          {
            "name": "BenchmarkParseMarkdown - ns/op",
            "value": 48.05,
            "unit": "ns/op",
            "extra": "24982993 times\n4 procs"
          },
          {
            "name": "BenchmarkParseMarkdown - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "24982993 times\n4 procs"
          },
          {
            "name": "BenchmarkParseMarkdown - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "24982993 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID",
            "value": 214.9,
            "unit": "ns/op\t      64 B/op\t       2 allocs/op",
            "extra": "5563263 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 214.9,
            "unit": "ns/op",
            "extra": "5563263 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "5563263 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "5563263 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 411.5,
            "unit": "ns/op\t     240 B/op\t       3 allocs/op",
            "extra": "2911029 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 411.5,
            "unit": "ns/op",
            "extra": "2911029 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 240,
            "unit": "B/op",
            "extra": "2911029 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "2911029 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 118.6,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "10102639 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 118.6,
            "unit": "ns/op",
            "extra": "10102639 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "10102639 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "10102639 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jone Marius Vignes",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "committer": {
            "name": "Jone Marius Vignes",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "id": "95ac9b52e7ff3f99f167ccfd8d702ed81ca2f6ec",
          "message": "refactor: improve readability across docs, cli, and tests",
          "timestamp": "2026-03-15T12:31:54Z",
          "url": "https://github.com/inful/mdid/commit/95ac9b52e7ff3f99f167ccfd8d702ed81ca2f6ec"
        },
        "date": 1773633964826,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkParseMarkdown",
            "value": 48.01,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "24967678 times\n4 procs"
          },
          {
            "name": "BenchmarkParseMarkdown - ns/op",
            "value": 48.01,
            "unit": "ns/op",
            "extra": "24967678 times\n4 procs"
          },
          {
            "name": "BenchmarkParseMarkdown - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "24967678 times\n4 procs"
          },
          {
            "name": "BenchmarkParseMarkdown - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "24967678 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID",
            "value": 215.4,
            "unit": "ns/op\t      64 B/op\t       2 allocs/op",
            "extra": "5555563 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 215.4,
            "unit": "ns/op",
            "extra": "5555563 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "5555563 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "5555563 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 411.1,
            "unit": "ns/op\t     240 B/op\t       3 allocs/op",
            "extra": "2913276 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 411.1,
            "unit": "ns/op",
            "extra": "2913276 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 240,
            "unit": "B/op",
            "extra": "2913276 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "2913276 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 119.7,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "9995539 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 119.7,
            "unit": "ns/op",
            "extra": "9995539 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "9995539 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "9995539 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "inful@users.noreply.github.com",
            "name": "Jone Marius Vignes",
            "username": "inful"
          },
          "committer": {
            "email": "inful@users.noreply.github.com",
            "name": "Jone Marius Vignes",
            "username": "inful"
          },
          "distinct": true,
          "id": "b37ec7213e454e4c606d11f7bf3af6bd3738fb32",
          "message": "feat: add FrontmatterDocument interface and ProcessDocument functions\n\n- Add FrontmatterDocument interface with Has and SetString methods;\n  satisfied structurally by *mdfm.Document with no changes to mdfm\n- Add ProcessDocument and ProcessDocumentAtTime for callers that already\n  hold a parsed document, avoiding a redundant parse round-trip\n- Add stubDoc-based tests covering uid injection, idempotency, and\n  error propagation from Has and SetString\n- Document interface and new functions in README\n- Bump CLI version to 0.2.0",
          "timestamp": "2026-03-17T22:16:16Z",
          "tree_id": "34bce06ff0115eb521104b034eb961cdda8d8802",
          "url": "https://github.com/inful/mdid/commit/b37ec7213e454e4c606d11f7bf3af6bd3738fb32"
        },
        "date": 1773785840164,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkGenerateUID",
            "value": 227.8,
            "unit": "ns/op\t      64 B/op\t       2 allocs/op",
            "extra": "5299657 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 227.8,
            "unit": "ns/op",
            "extra": "5299657 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "5299657 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "5299657 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 33344,
            "unit": "ns/op\t   60491 B/op\t     230 allocs/op",
            "extra": "36079 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 33344,
            "unit": "ns/op",
            "extra": "36079 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 60491,
            "unit": "B/op",
            "extra": "36079 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 230,
            "unit": "allocs/op",
            "extra": "36079 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 21852,
            "unit": "ns/op\t   38206 B/op\t     166 allocs/op",
            "extra": "56606 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 21852,
            "unit": "ns/op",
            "extra": "56606 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 38206,
            "unit": "B/op",
            "extra": "56606 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 166,
            "unit": "allocs/op",
            "extra": "56606 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID",
            "value": 558900,
            "unit": "ns/op\t   22268 B/op\t     102 allocs/op",
            "extra": "1940 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - ns/op",
            "value": 558900,
            "unit": "ns/op",
            "extra": "1940 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - B/op",
            "value": 22268,
            "unit": "B/op",
            "extra": "1940 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - allocs/op",
            "value": 102,
            "unit": "allocs/op",
            "extra": "1940 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID",
            "value": 62154,
            "unit": "ns/op\t   30757 B/op\t     131 allocs/op",
            "extra": "19393 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - ns/op",
            "value": 62154,
            "unit": "ns/op",
            "extra": "19393 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - B/op",
            "value": 30757,
            "unit": "B/op",
            "extra": "19393 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - allocs/op",
            "value": 131,
            "unit": "allocs/op",
            "extra": "19393 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected",
            "value": 2691,
            "unit": "ns/op\t     400 B/op\t       5 allocs/op",
            "extra": "446283 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - ns/op",
            "value": 2691,
            "unit": "ns/op",
            "extra": "446283 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - B/op",
            "value": 400,
            "unit": "B/op",
            "extra": "446283 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "446283 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect",
            "value": 144017,
            "unit": "ns/op\t     168 B/op\t       3 allocs/op",
            "extra": "9210 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - ns/op",
            "value": 144017,
            "unit": "ns/op",
            "extra": "9210 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - B/op",
            "value": 168,
            "unit": "B/op",
            "extra": "9210 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "9210 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jone Marius Vignes",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "committer": {
            "name": "Jone Marius Vignes",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "id": "b37ec7213e454e4c606d11f7bf3af6bd3738fb32",
          "message": "feat: add FrontmatterDocument interface and ProcessDocument functions\n\n- Add FrontmatterDocument interface with Has and SetString methods;\n  satisfied structurally by *mdfm.Document with no changes to mdfm\n- Add ProcessDocument and ProcessDocumentAtTime for callers that already\n  hold a parsed document, avoiding a redundant parse round-trip\n- Add stubDoc-based tests covering uid injection, idempotency, and\n  error propagation from Has and SetString\n- Document interface and new functions in README\n- Bump CLI version to 0.2.0",
          "timestamp": "2026-03-17T22:16:16Z",
          "url": "https://github.com/inful/mdid/commit/b37ec7213e454e4c606d11f7bf3af6bd3738fb32"
        },
        "date": 1774238367079,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkGenerateUID",
            "value": 214.9,
            "unit": "ns/op\t      64 B/op\t       2 allocs/op",
            "extra": "5600895 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 214.9,
            "unit": "ns/op",
            "extra": "5600895 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "5600895 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "5600895 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 35788,
            "unit": "ns/op\t   60491 B/op\t     230 allocs/op",
            "extra": "32961 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 35788,
            "unit": "ns/op",
            "extra": "32961 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 60491,
            "unit": "B/op",
            "extra": "32961 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 230,
            "unit": "allocs/op",
            "extra": "32961 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 22175,
            "unit": "ns/op\t   38206 B/op\t     166 allocs/op",
            "extra": "53835 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 22175,
            "unit": "ns/op",
            "extra": "53835 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 38206,
            "unit": "B/op",
            "extra": "53835 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 166,
            "unit": "allocs/op",
            "extra": "53835 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID",
            "value": 602348,
            "unit": "ns/op\t   22268 B/op\t     102 allocs/op",
            "extra": "1992 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - ns/op",
            "value": 602348,
            "unit": "ns/op",
            "extra": "1992 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - B/op",
            "value": 22268,
            "unit": "B/op",
            "extra": "1992 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - allocs/op",
            "value": 102,
            "unit": "allocs/op",
            "extra": "1992 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID",
            "value": 63685,
            "unit": "ns/op\t   30757 B/op\t     131 allocs/op",
            "extra": "18504 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - ns/op",
            "value": 63685,
            "unit": "ns/op",
            "extra": "18504 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - B/op",
            "value": 30757,
            "unit": "B/op",
            "extra": "18504 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - allocs/op",
            "value": 131,
            "unit": "allocs/op",
            "extra": "18504 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected",
            "value": 2337,
            "unit": "ns/op\t     400 B/op\t       5 allocs/op",
            "extra": "487292 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - ns/op",
            "value": 2337,
            "unit": "ns/op",
            "extra": "487292 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - B/op",
            "value": 400,
            "unit": "B/op",
            "extra": "487292 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "487292 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect",
            "value": 182218,
            "unit": "ns/op\t     168 B/op\t       3 allocs/op",
            "extra": "6615 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - ns/op",
            "value": 182218,
            "unit": "ns/op",
            "extra": "6615 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - B/op",
            "value": 168,
            "unit": "B/op",
            "extra": "6615 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "6615 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jone Marius Vignes",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "committer": {
            "name": "Jone Marius Vignes",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "id": "b37ec7213e454e4c606d11f7bf3af6bd3738fb32",
          "message": "feat: add FrontmatterDocument interface and ProcessDocument functions\n\n- Add FrontmatterDocument interface with Has and SetString methods;\n  satisfied structurally by *mdfm.Document with no changes to mdfm\n- Add ProcessDocument and ProcessDocumentAtTime for callers that already\n  hold a parsed document, avoiding a redundant parse round-trip\n- Add stubDoc-based tests covering uid injection, idempotency, and\n  error propagation from Has and SetString\n- Document interface and new functions in README\n- Bump CLI version to 0.2.0",
          "timestamp": "2026-03-17T22:16:16Z",
          "url": "https://github.com/inful/mdid/commit/b37ec7213e454e4c606d11f7bf3af6bd3738fb32"
        },
        "date": 1774843642659,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkGenerateUID",
            "value": 211.8,
            "unit": "ns/op\t      64 B/op\t       2 allocs/op",
            "extra": "5665920 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 211.8,
            "unit": "ns/op",
            "extra": "5665920 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "5665920 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "5665920 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 35116,
            "unit": "ns/op\t   60491 B/op\t     230 allocs/op",
            "extra": "34260 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 35116,
            "unit": "ns/op",
            "extra": "34260 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 60491,
            "unit": "B/op",
            "extra": "34260 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 230,
            "unit": "allocs/op",
            "extra": "34260 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 21941,
            "unit": "ns/op\t   38206 B/op\t     166 allocs/op",
            "extra": "54208 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 21941,
            "unit": "ns/op",
            "extra": "54208 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 38206,
            "unit": "B/op",
            "extra": "54208 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 166,
            "unit": "allocs/op",
            "extra": "54208 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID",
            "value": 793321,
            "unit": "ns/op\t   22268 B/op\t     102 allocs/op",
            "extra": "1453 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - ns/op",
            "value": 793321,
            "unit": "ns/op",
            "extra": "1453 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - B/op",
            "value": 22268,
            "unit": "B/op",
            "extra": "1453 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - allocs/op",
            "value": 102,
            "unit": "allocs/op",
            "extra": "1453 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID",
            "value": 59416,
            "unit": "ns/op\t   30757 B/op\t     131 allocs/op",
            "extra": "20014 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - ns/op",
            "value": 59416,
            "unit": "ns/op",
            "extra": "20014 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - B/op",
            "value": 30757,
            "unit": "B/op",
            "extra": "20014 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - allocs/op",
            "value": 131,
            "unit": "allocs/op",
            "extra": "20014 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected",
            "value": 2111,
            "unit": "ns/op\t     400 B/op\t       5 allocs/op",
            "extra": "558061 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - ns/op",
            "value": 2111,
            "unit": "ns/op",
            "extra": "558061 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - B/op",
            "value": 400,
            "unit": "B/op",
            "extra": "558061 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "558061 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect",
            "value": 246814,
            "unit": "ns/op\t     168 B/op\t       3 allocs/op",
            "extra": "5066 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - ns/op",
            "value": 246814,
            "unit": "ns/op",
            "extra": "5066 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - B/op",
            "value": 168,
            "unit": "B/op",
            "extra": "5066 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "5066 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jone Marius Vignes",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "committer": {
            "name": "Jone Marius Vignes",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "id": "b37ec7213e454e4c606d11f7bf3af6bd3738fb32",
          "message": "feat: add FrontmatterDocument interface and ProcessDocument functions\n\n- Add FrontmatterDocument interface with Has and SetString methods;\n  satisfied structurally by *mdfm.Document with no changes to mdfm\n- Add ProcessDocument and ProcessDocumentAtTime for callers that already\n  hold a parsed document, avoiding a redundant parse round-trip\n- Add stubDoc-based tests covering uid injection, idempotency, and\n  error propagation from Has and SetString\n- Document interface and new functions in README\n- Bump CLI version to 0.2.0",
          "timestamp": "2026-03-17T22:16:16Z",
          "url": "https://github.com/inful/mdid/commit/b37ec7213e454e4c606d11f7bf3af6bd3738fb32"
        },
        "date": 1775448401474,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkGenerateUID",
            "value": 192.6,
            "unit": "ns/op\t      64 B/op\t       2 allocs/op",
            "extra": "5674573 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 192.6,
            "unit": "ns/op",
            "extra": "5674573 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "5674573 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "5674573 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 32780,
            "unit": "ns/op\t   60491 B/op\t     230 allocs/op",
            "extra": "36012 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 32780,
            "unit": "ns/op",
            "extra": "36012 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 60491,
            "unit": "B/op",
            "extra": "36012 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 230,
            "unit": "allocs/op",
            "extra": "36012 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 20568,
            "unit": "ns/op\t   38207 B/op\t     166 allocs/op",
            "extra": "57642 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 20568,
            "unit": "ns/op",
            "extra": "57642 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 38207,
            "unit": "B/op",
            "extra": "57642 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 166,
            "unit": "allocs/op",
            "extra": "57642 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID",
            "value": 386935,
            "unit": "ns/op\t   22268 B/op\t     102 allocs/op",
            "extra": "2870 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - ns/op",
            "value": 386935,
            "unit": "ns/op",
            "extra": "2870 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - B/op",
            "value": 22268,
            "unit": "B/op",
            "extra": "2870 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - allocs/op",
            "value": 102,
            "unit": "allocs/op",
            "extra": "2870 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID",
            "value": 42561,
            "unit": "ns/op\t   30757 B/op\t     131 allocs/op",
            "extra": "28808 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - ns/op",
            "value": 42561,
            "unit": "ns/op",
            "extra": "28808 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - B/op",
            "value": 30757,
            "unit": "B/op",
            "extra": "28808 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - allocs/op",
            "value": 131,
            "unit": "allocs/op",
            "extra": "28808 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected",
            "value": 1084,
            "unit": "ns/op\t     400 B/op\t       5 allocs/op",
            "extra": "986068 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - ns/op",
            "value": 1084,
            "unit": "ns/op",
            "extra": "986068 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - B/op",
            "value": 400,
            "unit": "B/op",
            "extra": "986068 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "986068 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect",
            "value": 114322,
            "unit": "ns/op\t     168 B/op\t       3 allocs/op",
            "extra": "9712 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - ns/op",
            "value": 114322,
            "unit": "ns/op",
            "extra": "9712 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - B/op",
            "value": 168,
            "unit": "B/op",
            "extra": "9712 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "9712 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jone Marius Vignes",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "committer": {
            "name": "Jone Marius Vignes",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "id": "b37ec7213e454e4c606d11f7bf3af6bd3738fb32",
          "message": "feat: add FrontmatterDocument interface and ProcessDocument functions\n\n- Add FrontmatterDocument interface with Has and SetString methods;\n  satisfied structurally by *mdfm.Document with no changes to mdfm\n- Add ProcessDocument and ProcessDocumentAtTime for callers that already\n  hold a parsed document, avoiding a redundant parse round-trip\n- Add stubDoc-based tests covering uid injection, idempotency, and\n  error propagation from Has and SetString\n- Document interface and new functions in README\n- Bump CLI version to 0.2.0",
          "timestamp": "2026-03-17T22:16:16Z",
          "url": "https://github.com/inful/mdid/commit/b37ec7213e454e4c606d11f7bf3af6bd3738fb32"
        },
        "date": 1776053575911,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkGenerateUID",
            "value": 212.8,
            "unit": "ns/op\t      64 B/op\t       2 allocs/op",
            "extra": "5625201 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 212.8,
            "unit": "ns/op",
            "extra": "5625201 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "5625201 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "5625201 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 35234,
            "unit": "ns/op\t   60491 B/op\t     230 allocs/op",
            "extra": "33920 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 35234,
            "unit": "ns/op",
            "extra": "33920 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 60491,
            "unit": "B/op",
            "extra": "33920 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 230,
            "unit": "allocs/op",
            "extra": "33920 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 22371,
            "unit": "ns/op\t   38207 B/op\t     166 allocs/op",
            "extra": "53348 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 22371,
            "unit": "ns/op",
            "extra": "53348 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 38207,
            "unit": "B/op",
            "extra": "53348 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 166,
            "unit": "allocs/op",
            "extra": "53348 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID",
            "value": 557975,
            "unit": "ns/op\t   22268 B/op\t     102 allocs/op",
            "extra": "1962 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - ns/op",
            "value": 557975,
            "unit": "ns/op",
            "extra": "1962 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - B/op",
            "value": 22268,
            "unit": "B/op",
            "extra": "1962 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - allocs/op",
            "value": 102,
            "unit": "allocs/op",
            "extra": "1962 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID",
            "value": 64679,
            "unit": "ns/op\t   30757 B/op\t     131 allocs/op",
            "extra": "18522 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - ns/op",
            "value": 64679,
            "unit": "ns/op",
            "extra": "18522 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - B/op",
            "value": 30757,
            "unit": "B/op",
            "extra": "18522 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - allocs/op",
            "value": 131,
            "unit": "allocs/op",
            "extra": "18522 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected",
            "value": 2024,
            "unit": "ns/op\t     400 B/op\t       5 allocs/op",
            "extra": "572356 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - ns/op",
            "value": 2024,
            "unit": "ns/op",
            "extra": "572356 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - B/op",
            "value": 400,
            "unit": "B/op",
            "extra": "572356 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "572356 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect",
            "value": 173339,
            "unit": "ns/op\t     168 B/op\t       3 allocs/op",
            "extra": "6631 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - ns/op",
            "value": 173339,
            "unit": "ns/op",
            "extra": "6631 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - B/op",
            "value": 168,
            "unit": "B/op",
            "extra": "6631 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "6631 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jone Marius Vignes",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "committer": {
            "name": "Jone Marius Vignes",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "id": "b37ec7213e454e4c606d11f7bf3af6bd3738fb32",
          "message": "feat: add FrontmatterDocument interface and ProcessDocument functions\n\n- Add FrontmatterDocument interface with Has and SetString methods;\n  satisfied structurally by *mdfm.Document with no changes to mdfm\n- Add ProcessDocument and ProcessDocumentAtTime for callers that already\n  hold a parsed document, avoiding a redundant parse round-trip\n- Add stubDoc-based tests covering uid injection, idempotency, and\n  error propagation from Has and SetString\n- Document interface and new functions in README\n- Bump CLI version to 0.2.0",
          "timestamp": "2026-03-17T22:16:16Z",
          "url": "https://github.com/inful/mdid/commit/b37ec7213e454e4c606d11f7bf3af6bd3738fb32"
        },
        "date": 1776658357896,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkGenerateUID",
            "value": 214.1,
            "unit": "ns/op\t      64 B/op\t       2 allocs/op",
            "extra": "5553769 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 214.1,
            "unit": "ns/op",
            "extra": "5553769 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "5553769 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "5553769 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 35778,
            "unit": "ns/op\t   60491 B/op\t     230 allocs/op",
            "extra": "33674 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 35778,
            "unit": "ns/op",
            "extra": "33674 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 60491,
            "unit": "B/op",
            "extra": "33674 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 230,
            "unit": "allocs/op",
            "extra": "33674 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 22471,
            "unit": "ns/op\t   38206 B/op\t     166 allocs/op",
            "extra": "53628 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 22471,
            "unit": "ns/op",
            "extra": "53628 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 38206,
            "unit": "B/op",
            "extra": "53628 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 166,
            "unit": "allocs/op",
            "extra": "53628 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID",
            "value": 677830,
            "unit": "ns/op\t   22268 B/op\t     102 allocs/op",
            "extra": "1480 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - ns/op",
            "value": 677830,
            "unit": "ns/op",
            "extra": "1480 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - B/op",
            "value": 22268,
            "unit": "B/op",
            "extra": "1480 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - allocs/op",
            "value": 102,
            "unit": "allocs/op",
            "extra": "1480 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID",
            "value": 63134,
            "unit": "ns/op\t   30757 B/op\t     131 allocs/op",
            "extra": "18693 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - ns/op",
            "value": 63134,
            "unit": "ns/op",
            "extra": "18693 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - B/op",
            "value": 30757,
            "unit": "B/op",
            "extra": "18693 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - allocs/op",
            "value": 131,
            "unit": "allocs/op",
            "extra": "18693 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected",
            "value": 2090,
            "unit": "ns/op\t     400 B/op\t       5 allocs/op",
            "extra": "536161 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - ns/op",
            "value": 2090,
            "unit": "ns/op",
            "extra": "536161 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - B/op",
            "value": 400,
            "unit": "B/op",
            "extra": "536161 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "536161 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect",
            "value": 183202,
            "unit": "ns/op\t     168 B/op\t       3 allocs/op",
            "extra": "7036 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - ns/op",
            "value": 183202,
            "unit": "ns/op",
            "extra": "7036 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - B/op",
            "value": 168,
            "unit": "B/op",
            "extra": "7036 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "7036 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jone Marius Vignes",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "committer": {
            "name": "Jone Marius Vignes",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "id": "b37ec7213e454e4c606d11f7bf3af6bd3738fb32",
          "message": "feat: add FrontmatterDocument interface and ProcessDocument functions\n\n- Add FrontmatterDocument interface with Has and SetString methods;\n  satisfied structurally by *mdfm.Document with no changes to mdfm\n- Add ProcessDocument and ProcessDocumentAtTime for callers that already\n  hold a parsed document, avoiding a redundant parse round-trip\n- Add stubDoc-based tests covering uid injection, idempotency, and\n  error propagation from Has and SetString\n- Document interface and new functions in README\n- Bump CLI version to 0.2.0",
          "timestamp": "2026-03-17T22:16:16Z",
          "url": "https://github.com/inful/mdid/commit/b37ec7213e454e4c606d11f7bf3af6bd3738fb32"
        },
        "date": 1777263601828,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkGenerateUID",
            "value": 213,
            "unit": "ns/op\t      64 B/op\t       2 allocs/op",
            "extra": "5630288 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 213,
            "unit": "ns/op",
            "extra": "5630288 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "5630288 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "5630288 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 35480,
            "unit": "ns/op\t   60491 B/op\t     230 allocs/op",
            "extra": "33763 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 35480,
            "unit": "ns/op",
            "extra": "33763 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 60491,
            "unit": "B/op",
            "extra": "33763 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 230,
            "unit": "allocs/op",
            "extra": "33763 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 22362,
            "unit": "ns/op\t   38206 B/op\t     166 allocs/op",
            "extra": "53412 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 22362,
            "unit": "ns/op",
            "extra": "53412 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 38206,
            "unit": "B/op",
            "extra": "53412 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 166,
            "unit": "allocs/op",
            "extra": "53412 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID",
            "value": 824639,
            "unit": "ns/op\t   22268 B/op\t     102 allocs/op",
            "extra": "1501 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - ns/op",
            "value": 824639,
            "unit": "ns/op",
            "extra": "1501 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - B/op",
            "value": 22268,
            "unit": "B/op",
            "extra": "1501 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - allocs/op",
            "value": 102,
            "unit": "allocs/op",
            "extra": "1501 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID",
            "value": 58223,
            "unit": "ns/op\t   30757 B/op\t     131 allocs/op",
            "extra": "20520 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - ns/op",
            "value": 58223,
            "unit": "ns/op",
            "extra": "20520 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - B/op",
            "value": 30757,
            "unit": "B/op",
            "extra": "20520 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - allocs/op",
            "value": 131,
            "unit": "allocs/op",
            "extra": "20520 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected",
            "value": 2074,
            "unit": "ns/op\t     400 B/op\t       5 allocs/op",
            "extra": "548122 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - ns/op",
            "value": 2074,
            "unit": "ns/op",
            "extra": "548122 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - B/op",
            "value": 400,
            "unit": "B/op",
            "extra": "548122 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "548122 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect",
            "value": 225658,
            "unit": "ns/op\t     168 B/op\t       3 allocs/op",
            "extra": "5040 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - ns/op",
            "value": 225658,
            "unit": "ns/op",
            "extra": "5040 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - B/op",
            "value": 168,
            "unit": "B/op",
            "extra": "5040 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "5040 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jone Marius Vignes",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "committer": {
            "name": "Jone Marius Vignes",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "id": "b37ec7213e454e4c606d11f7bf3af6bd3738fb32",
          "message": "feat: add FrontmatterDocument interface and ProcessDocument functions\n\n- Add FrontmatterDocument interface with Has and SetString methods;\n  satisfied structurally by *mdfm.Document with no changes to mdfm\n- Add ProcessDocument and ProcessDocumentAtTime for callers that already\n  hold a parsed document, avoiding a redundant parse round-trip\n- Add stubDoc-based tests covering uid injection, idempotency, and\n  error propagation from Has and SetString\n- Document interface and new functions in README\n- Bump CLI version to 0.2.0",
          "timestamp": "2026-03-17T22:16:16Z",
          "url": "https://github.com/inful/mdid/commit/b37ec7213e454e4c606d11f7bf3af6bd3738fb32"
        },
        "date": 1777868712586,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkGenerateUID",
            "value": 213.2,
            "unit": "ns/op\t      64 B/op\t       2 allocs/op",
            "extra": "5625632 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 213.2,
            "unit": "ns/op",
            "extra": "5625632 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "5625632 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "5625632 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 35947,
            "unit": "ns/op\t   60491 B/op\t     230 allocs/op",
            "extra": "33570 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 35947,
            "unit": "ns/op",
            "extra": "33570 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 60491,
            "unit": "B/op",
            "extra": "33570 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 230,
            "unit": "allocs/op",
            "extra": "33570 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 23119,
            "unit": "ns/op\t   38206 B/op\t     166 allocs/op",
            "extra": "52507 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 23119,
            "unit": "ns/op",
            "extra": "52507 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 38206,
            "unit": "B/op",
            "extra": "52507 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 166,
            "unit": "allocs/op",
            "extra": "52507 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID",
            "value": 602388,
            "unit": "ns/op\t   22268 B/op\t     102 allocs/op",
            "extra": "1903 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - ns/op",
            "value": 602388,
            "unit": "ns/op",
            "extra": "1903 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - B/op",
            "value": 22268,
            "unit": "B/op",
            "extra": "1903 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - allocs/op",
            "value": 102,
            "unit": "allocs/op",
            "extra": "1903 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID",
            "value": 64741,
            "unit": "ns/op\t   30757 B/op\t     131 allocs/op",
            "extra": "18436 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - ns/op",
            "value": 64741,
            "unit": "ns/op",
            "extra": "18436 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - B/op",
            "value": 30757,
            "unit": "B/op",
            "extra": "18436 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - allocs/op",
            "value": 131,
            "unit": "allocs/op",
            "extra": "18436 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected",
            "value": 2102,
            "unit": "ns/op\t     400 B/op\t       5 allocs/op",
            "extra": "545119 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - ns/op",
            "value": 2102,
            "unit": "ns/op",
            "extra": "545119 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - B/op",
            "value": 400,
            "unit": "B/op",
            "extra": "545119 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "545119 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect",
            "value": 191423,
            "unit": "ns/op\t     168 B/op\t       3 allocs/op",
            "extra": "5796 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - ns/op",
            "value": 191423,
            "unit": "ns/op",
            "extra": "5796 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - B/op",
            "value": 168,
            "unit": "B/op",
            "extra": "5796 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "5796 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jone Marius Vignes",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "committer": {
            "name": "Jone Marius Vignes",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "id": "b37ec7213e454e4c606d11f7bf3af6bd3738fb32",
          "message": "feat: add FrontmatterDocument interface and ProcessDocument functions\n\n- Add FrontmatterDocument interface with Has and SetString methods;\n  satisfied structurally by *mdfm.Document with no changes to mdfm\n- Add ProcessDocument and ProcessDocumentAtTime for callers that already\n  hold a parsed document, avoiding a redundant parse round-trip\n- Add stubDoc-based tests covering uid injection, idempotency, and\n  error propagation from Has and SetString\n- Document interface and new functions in README\n- Bump CLI version to 0.2.0",
          "timestamp": "2026-03-17T22:16:16Z",
          "url": "https://github.com/inful/mdid/commit/b37ec7213e454e4c606d11f7bf3af6bd3738fb32"
        },
        "date": 1778473978390,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkGenerateUID",
            "value": 213.2,
            "unit": "ns/op\t      64 B/op\t       2 allocs/op",
            "extra": "5641929 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 213.2,
            "unit": "ns/op",
            "extra": "5641929 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "5641929 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "5641929 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 35938,
            "unit": "ns/op\t   60491 B/op\t     230 allocs/op",
            "extra": "33165 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 35938,
            "unit": "ns/op",
            "extra": "33165 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 60491,
            "unit": "B/op",
            "extra": "33165 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 230,
            "unit": "allocs/op",
            "extra": "33165 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 22329,
            "unit": "ns/op\t   38206 B/op\t     166 allocs/op",
            "extra": "53534 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 22329,
            "unit": "ns/op",
            "extra": "53534 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 38206,
            "unit": "B/op",
            "extra": "53534 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 166,
            "unit": "allocs/op",
            "extra": "53534 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID",
            "value": 649682,
            "unit": "ns/op\t   22268 B/op\t     102 allocs/op",
            "extra": "2012 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - ns/op",
            "value": 649682,
            "unit": "ns/op",
            "extra": "2012 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - B/op",
            "value": 22268,
            "unit": "B/op",
            "extra": "2012 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - allocs/op",
            "value": 102,
            "unit": "allocs/op",
            "extra": "2012 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID",
            "value": 62362,
            "unit": "ns/op\t   30757 B/op\t     131 allocs/op",
            "extra": "19194 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - ns/op",
            "value": 62362,
            "unit": "ns/op",
            "extra": "19194 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - B/op",
            "value": 30757,
            "unit": "B/op",
            "extra": "19194 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - allocs/op",
            "value": 131,
            "unit": "allocs/op",
            "extra": "19194 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected",
            "value": 2085,
            "unit": "ns/op\t     400 B/op\t       5 allocs/op",
            "extra": "527292 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - ns/op",
            "value": 2085,
            "unit": "ns/op",
            "extra": "527292 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - B/op",
            "value": 400,
            "unit": "B/op",
            "extra": "527292 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "527292 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect",
            "value": 185180,
            "unit": "ns/op\t     168 B/op\t       3 allocs/op",
            "extra": "6715 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - ns/op",
            "value": 185180,
            "unit": "ns/op",
            "extra": "6715 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - B/op",
            "value": 168,
            "unit": "B/op",
            "extra": "6715 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "6715 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jone Marius Vignes",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "committer": {
            "name": "Jone Marius Vignes",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "id": "b37ec7213e454e4c606d11f7bf3af6bd3738fb32",
          "message": "feat: add FrontmatterDocument interface and ProcessDocument functions\n\n- Add FrontmatterDocument interface with Has and SetString methods;\n  satisfied structurally by *mdfm.Document with no changes to mdfm\n- Add ProcessDocument and ProcessDocumentAtTime for callers that already\n  hold a parsed document, avoiding a redundant parse round-trip\n- Add stubDoc-based tests covering uid injection, idempotency, and\n  error propagation from Has and SetString\n- Document interface and new functions in README\n- Bump CLI version to 0.2.0",
          "timestamp": "2026-03-17T22:16:16Z",
          "url": "https://github.com/inful/mdid/commit/b37ec7213e454e4c606d11f7bf3af6bd3738fb32"
        },
        "date": 1779078935278,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkGenerateUID",
            "value": 216.6,
            "unit": "ns/op\t      64 B/op\t       2 allocs/op",
            "extra": "5301096 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 216.6,
            "unit": "ns/op",
            "extra": "5301096 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "5301096 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "5301096 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 35193,
            "unit": "ns/op\t   60491 B/op\t     230 allocs/op",
            "extra": "34338 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 35193,
            "unit": "ns/op",
            "extra": "34338 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 60491,
            "unit": "B/op",
            "extra": "34338 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 230,
            "unit": "allocs/op",
            "extra": "34338 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 21994,
            "unit": "ns/op\t   38206 B/op\t     166 allocs/op",
            "extra": "54273 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 21994,
            "unit": "ns/op",
            "extra": "54273 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 38206,
            "unit": "B/op",
            "extra": "54273 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 166,
            "unit": "allocs/op",
            "extra": "54273 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID",
            "value": 637830,
            "unit": "ns/op\t   22268 B/op\t     102 allocs/op",
            "extra": "1756 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - ns/op",
            "value": 637830,
            "unit": "ns/op",
            "extra": "1756 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - B/op",
            "value": 22268,
            "unit": "B/op",
            "extra": "1756 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - allocs/op",
            "value": 102,
            "unit": "allocs/op",
            "extra": "1756 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID",
            "value": 61812,
            "unit": "ns/op\t   30757 B/op\t     131 allocs/op",
            "extra": "19682 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - ns/op",
            "value": 61812,
            "unit": "ns/op",
            "extra": "19682 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - B/op",
            "value": 30757,
            "unit": "B/op",
            "extra": "19682 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - allocs/op",
            "value": 131,
            "unit": "allocs/op",
            "extra": "19682 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected",
            "value": 2068,
            "unit": "ns/op\t     400 B/op\t       5 allocs/op",
            "extra": "555656 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - ns/op",
            "value": 2068,
            "unit": "ns/op",
            "extra": "555656 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - B/op",
            "value": 400,
            "unit": "B/op",
            "extra": "555656 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "555656 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect",
            "value": 176264,
            "unit": "ns/op\t     168 B/op\t       3 allocs/op",
            "extra": "6589 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - ns/op",
            "value": 176264,
            "unit": "ns/op",
            "extra": "6589 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - B/op",
            "value": 168,
            "unit": "B/op",
            "extra": "6589 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "6589 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jone Marius Vignes",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "committer": {
            "name": "Jone Marius Vignes",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "id": "b37ec7213e454e4c606d11f7bf3af6bd3738fb32",
          "message": "feat: add FrontmatterDocument interface and ProcessDocument functions\n\n- Add FrontmatterDocument interface with Has and SetString methods;\n  satisfied structurally by *mdfm.Document with no changes to mdfm\n- Add ProcessDocument and ProcessDocumentAtTime for callers that already\n  hold a parsed document, avoiding a redundant parse round-trip\n- Add stubDoc-based tests covering uid injection, idempotency, and\n  error propagation from Has and SetString\n- Document interface and new functions in README\n- Bump CLI version to 0.2.0",
          "timestamp": "2026-03-17T22:16:16Z",
          "url": "https://github.com/inful/mdid/commit/b37ec7213e454e4c606d11f7bf3af6bd3738fb32"
        },
        "date": 1779683870746,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkGenerateUID",
            "value": 173.1,
            "unit": "ns/op\t      64 B/op\t       2 allocs/op",
            "extra": "6645738 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 173.1,
            "unit": "ns/op",
            "extra": "6645738 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "6645738 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "6645738 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 25469,
            "unit": "ns/op\t   60491 B/op\t     230 allocs/op",
            "extra": "47461 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 25469,
            "unit": "ns/op",
            "extra": "47461 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 60491,
            "unit": "B/op",
            "extra": "47461 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 230,
            "unit": "allocs/op",
            "extra": "47461 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 15919,
            "unit": "ns/op\t   38206 B/op\t     166 allocs/op",
            "extra": "74650 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 15919,
            "unit": "ns/op",
            "extra": "74650 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 38206,
            "unit": "B/op",
            "extra": "74650 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 166,
            "unit": "allocs/op",
            "extra": "74650 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID",
            "value": 2033687,
            "unit": "ns/op\t   22269 B/op\t     102 allocs/op",
            "extra": "615 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - ns/op",
            "value": 2033687,
            "unit": "ns/op",
            "extra": "615 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - B/op",
            "value": 22269,
            "unit": "B/op",
            "extra": "615 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - allocs/op",
            "value": 102,
            "unit": "allocs/op",
            "extra": "615 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID",
            "value": 43477,
            "unit": "ns/op\t   30758 B/op\t     131 allocs/op",
            "extra": "27504 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - ns/op",
            "value": 43477,
            "unit": "ns/op",
            "extra": "27504 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - B/op",
            "value": 30758,
            "unit": "B/op",
            "extra": "27504 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - allocs/op",
            "value": 131,
            "unit": "allocs/op",
            "extra": "27504 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected",
            "value": 1853,
            "unit": "ns/op\t     400 B/op\t       5 allocs/op",
            "extra": "636172 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - ns/op",
            "value": 1853,
            "unit": "ns/op",
            "extra": "636172 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - B/op",
            "value": 400,
            "unit": "B/op",
            "extra": "636172 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "636172 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect",
            "value": 277243,
            "unit": "ns/op\t     168 B/op\t       3 allocs/op",
            "extra": "4411 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - ns/op",
            "value": 277243,
            "unit": "ns/op",
            "extra": "4411 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - B/op",
            "value": 168,
            "unit": "B/op",
            "extra": "4411 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "4411 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jone Marius Vignes",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "committer": {
            "name": "Jone Marius Vignes",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "id": "b37ec7213e454e4c606d11f7bf3af6bd3738fb32",
          "message": "feat: add FrontmatterDocument interface and ProcessDocument functions\n\n- Add FrontmatterDocument interface with Has and SetString methods;\n  satisfied structurally by *mdfm.Document with no changes to mdfm\n- Add ProcessDocument and ProcessDocumentAtTime for callers that already\n  hold a parsed document, avoiding a redundant parse round-trip\n- Add stubDoc-based tests covering uid injection, idempotency, and\n  error propagation from Has and SetString\n- Document interface and new functions in README\n- Bump CLI version to 0.2.0",
          "timestamp": "2026-03-17T22:16:16Z",
          "url": "https://github.com/inful/mdid/commit/b37ec7213e454e4c606d11f7bf3af6bd3738fb32"
        },
        "date": 1780288824547,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkGenerateUID",
            "value": 247.1,
            "unit": "ns/op\t      64 B/op\t       2 allocs/op",
            "extra": "4918801 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 247.1,
            "unit": "ns/op",
            "extra": "4918801 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "4918801 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "4918801 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 39086,
            "unit": "ns/op\t   60491 B/op\t     230 allocs/op",
            "extra": "27560 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 39086,
            "unit": "ns/op",
            "extra": "27560 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 60491,
            "unit": "B/op",
            "extra": "27560 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 230,
            "unit": "allocs/op",
            "extra": "27560 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 20577,
            "unit": "ns/op\t   38206 B/op\t     166 allocs/op",
            "extra": "59083 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 20577,
            "unit": "ns/op",
            "extra": "59083 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 38206,
            "unit": "B/op",
            "extra": "59083 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 166,
            "unit": "allocs/op",
            "extra": "59083 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID",
            "value": 613438,
            "unit": "ns/op\t   22268 B/op\t     102 allocs/op",
            "extra": "1767 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - ns/op",
            "value": 613438,
            "unit": "ns/op",
            "extra": "1767 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - B/op",
            "value": 22268,
            "unit": "B/op",
            "extra": "1767 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - allocs/op",
            "value": 102,
            "unit": "allocs/op",
            "extra": "1767 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID",
            "value": 58847,
            "unit": "ns/op\t   30757 B/op\t     131 allocs/op",
            "extra": "20304 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - ns/op",
            "value": 58847,
            "unit": "ns/op",
            "extra": "20304 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - B/op",
            "value": 30757,
            "unit": "B/op",
            "extra": "20304 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - allocs/op",
            "value": 131,
            "unit": "allocs/op",
            "extra": "20304 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected",
            "value": 2369,
            "unit": "ns/op\t     400 B/op\t       5 allocs/op",
            "extra": "495037 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - ns/op",
            "value": 2369,
            "unit": "ns/op",
            "extra": "495037 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - B/op",
            "value": 400,
            "unit": "B/op",
            "extra": "495037 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "495037 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect",
            "value": 132368,
            "unit": "ns/op\t     168 B/op\t       3 allocs/op",
            "extra": "8635 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - ns/op",
            "value": 132368,
            "unit": "ns/op",
            "extra": "8635 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - B/op",
            "value": 168,
            "unit": "B/op",
            "extra": "8635 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "8635 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jone Marius Vignes",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "committer": {
            "name": "Jone Marius Vignes",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "id": "b37ec7213e454e4c606d11f7bf3af6bd3738fb32",
          "message": "feat: add FrontmatterDocument interface and ProcessDocument functions\n\n- Add FrontmatterDocument interface with Has and SetString methods;\n  satisfied structurally by *mdfm.Document with no changes to mdfm\n- Add ProcessDocument and ProcessDocumentAtTime for callers that already\n  hold a parsed document, avoiding a redundant parse round-trip\n- Add stubDoc-based tests covering uid injection, idempotency, and\n  error propagation from Has and SetString\n- Document interface and new functions in README\n- Bump CLI version to 0.2.0",
          "timestamp": "2026-03-17T22:16:16Z",
          "url": "https://github.com/inful/mdid/commit/b37ec7213e454e4c606d11f7bf3af6bd3738fb32"
        },
        "date": 1780893512750,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkGenerateUID",
            "value": 232.3,
            "unit": "ns/op\t      64 B/op\t       2 allocs/op",
            "extra": "5103172 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 232.3,
            "unit": "ns/op",
            "extra": "5103172 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "5103172 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "5103172 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 32488,
            "unit": "ns/op\t   60491 B/op\t     230 allocs/op",
            "extra": "37124 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 32488,
            "unit": "ns/op",
            "extra": "37124 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 60491,
            "unit": "B/op",
            "extra": "37124 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 230,
            "unit": "allocs/op",
            "extra": "37124 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 20314,
            "unit": "ns/op\t   38206 B/op\t     166 allocs/op",
            "extra": "58509 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 20314,
            "unit": "ns/op",
            "extra": "58509 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 38206,
            "unit": "B/op",
            "extra": "58509 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 166,
            "unit": "allocs/op",
            "extra": "58509 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID",
            "value": 559524,
            "unit": "ns/op\t   22268 B/op\t     102 allocs/op",
            "extra": "2037 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - ns/op",
            "value": 559524,
            "unit": "ns/op",
            "extra": "2037 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - B/op",
            "value": 22268,
            "unit": "B/op",
            "extra": "2037 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - allocs/op",
            "value": 102,
            "unit": "allocs/op",
            "extra": "2037 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID",
            "value": 58808,
            "unit": "ns/op\t   30757 B/op\t     131 allocs/op",
            "extra": "20397 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - ns/op",
            "value": 58808,
            "unit": "ns/op",
            "extra": "20397 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - B/op",
            "value": 30757,
            "unit": "B/op",
            "extra": "20397 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - allocs/op",
            "value": 131,
            "unit": "allocs/op",
            "extra": "20397 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected",
            "value": 2365,
            "unit": "ns/op\t     400 B/op\t       5 allocs/op",
            "extra": "457386 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - ns/op",
            "value": 2365,
            "unit": "ns/op",
            "extra": "457386 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - B/op",
            "value": 400,
            "unit": "B/op",
            "extra": "457386 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "457386 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect",
            "value": 135669,
            "unit": "ns/op\t     168 B/op\t       3 allocs/op",
            "extra": "7924 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - ns/op",
            "value": 135669,
            "unit": "ns/op",
            "extra": "7924 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - B/op",
            "value": 168,
            "unit": "B/op",
            "extra": "7924 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "7924 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jone Marius Vignes",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "committer": {
            "name": "Jone Marius Vignes",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "id": "b37ec7213e454e4c606d11f7bf3af6bd3738fb32",
          "message": "feat: add FrontmatterDocument interface and ProcessDocument functions\n\n- Add FrontmatterDocument interface with Has and SetString methods;\n  satisfied structurally by *mdfm.Document with no changes to mdfm\n- Add ProcessDocument and ProcessDocumentAtTime for callers that already\n  hold a parsed document, avoiding a redundant parse round-trip\n- Add stubDoc-based tests covering uid injection, idempotency, and\n  error propagation from Has and SetString\n- Document interface and new functions in README\n- Bump CLI version to 0.2.0",
          "timestamp": "2026-03-17T22:16:16Z",
          "url": "https://github.com/inful/mdid/commit/b37ec7213e454e4c606d11f7bf3af6bd3738fb32"
        },
        "date": 1781498388852,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkGenerateUID",
            "value": 185.6,
            "unit": "ns/op\t      64 B/op\t       2 allocs/op",
            "extra": "6544095 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 185.6,
            "unit": "ns/op",
            "extra": "6544095 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "6544095 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "6544095 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 33485,
            "unit": "ns/op\t   60491 B/op\t     230 allocs/op",
            "extra": "37009 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 33485,
            "unit": "ns/op",
            "extra": "37009 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 60491,
            "unit": "B/op",
            "extra": "37009 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 230,
            "unit": "allocs/op",
            "extra": "37009 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 20961,
            "unit": "ns/op\t   38207 B/op\t     166 allocs/op",
            "extra": "56590 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 20961,
            "unit": "ns/op",
            "extra": "56590 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 38207,
            "unit": "B/op",
            "extra": "56590 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 166,
            "unit": "allocs/op",
            "extra": "56590 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID",
            "value": 603607,
            "unit": "ns/op\t   22268 B/op\t     102 allocs/op",
            "extra": "2144 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - ns/op",
            "value": 603607,
            "unit": "ns/op",
            "extra": "2144 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - B/op",
            "value": 22268,
            "unit": "B/op",
            "extra": "2144 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - allocs/op",
            "value": 102,
            "unit": "allocs/op",
            "extra": "2144 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID",
            "value": 41965,
            "unit": "ns/op\t   30758 B/op\t     131 allocs/op",
            "extra": "29150 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - ns/op",
            "value": 41965,
            "unit": "ns/op",
            "extra": "29150 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - B/op",
            "value": 30758,
            "unit": "B/op",
            "extra": "29150 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - allocs/op",
            "value": 131,
            "unit": "allocs/op",
            "extra": "29150 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected",
            "value": 1063,
            "unit": "ns/op\t     400 B/op\t       5 allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - ns/op",
            "value": 1063,
            "unit": "ns/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - B/op",
            "value": 400,
            "unit": "B/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect",
            "value": 173416,
            "unit": "ns/op\t     168 B/op\t       3 allocs/op",
            "extra": "6390 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - ns/op",
            "value": 173416,
            "unit": "ns/op",
            "extra": "6390 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - B/op",
            "value": 168,
            "unit": "B/op",
            "extra": "6390 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "6390 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "inful@users.noreply.github.com",
            "name": "Hermes Agent",
            "username": "inful"
          },
          "committer": {
            "email": "inful@users.noreply.github.com",
            "name": "Hermes Agent",
            "username": "inful"
          },
          "distinct": true,
          "id": "804e620a4d8c5e541c50e5c2948a49400fbfa70c",
          "message": "docs: correct overclaimed perf number in formatUUIDv7 doc comment\n\nThe previous wording said 'On a hot path this is ~5x faster' but the\nend-to-end GenerateUID improvement measured in the perf commit was\n~8% (345ns -> 318ns), with the CSPRNG syscall being the dominant cost.\nThe 5x figure would only apply to formatUUIDv7 in isolation, not the\nhot path it sits inside.\n\nReword to distinguish the microbenchmark claim from the end-to-end\nresult, and to acknowledge the CSPRNG syscall as the bottleneck.\n\nNo code change, no behavior change.",
          "timestamp": "2026-06-18T06:50:36+02:00",
          "tree_id": "d6a7e2a4a34a343296498e4b59a65bacf20bedd6",
          "url": "https://github.com/inful/mdid/commit/804e620a4d8c5e541c50e5c2948a49400fbfa70c"
        },
        "date": 1781759597542,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkGenerateUID",
            "value": 167.3,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "7121294 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 167.3,
            "unit": "ns/op",
            "extra": "7121294 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "7121294 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "7121294 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 27627,
            "unit": "ns/op\t   39063 B/op\t     170 allocs/op",
            "extra": "43540 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 27627,
            "unit": "ns/op",
            "extra": "43540 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 39063,
            "unit": "B/op",
            "extra": "43540 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 170,
            "unit": "allocs/op",
            "extra": "43540 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 12019,
            "unit": "ns/op\t    9849 B/op\t      89 allocs/op",
            "extra": "96758 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 12019,
            "unit": "ns/op",
            "extra": "96758 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 9849,
            "unit": "B/op",
            "extra": "96758 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 89,
            "unit": "allocs/op",
            "extra": "96758 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID",
            "value": 774563,
            "unit": "ns/op\t   22284 B/op\t     102 allocs/op",
            "extra": "1398 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - ns/op",
            "value": 774563,
            "unit": "ns/op",
            "extra": "1398 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - B/op",
            "value": 22284,
            "unit": "B/op",
            "extra": "1398 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - allocs/op",
            "value": 102,
            "unit": "allocs/op",
            "extra": "1398 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID",
            "value": 57754,
            "unit": "ns/op\t   16755 B/op\t      94 allocs/op",
            "extra": "20528 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - ns/op",
            "value": 57754,
            "unit": "ns/op",
            "extra": "20528 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - B/op",
            "value": 16755,
            "unit": "B/op",
            "extra": "20528 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - allocs/op",
            "value": 94,
            "unit": "allocs/op",
            "extra": "20528 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected",
            "value": 2119,
            "unit": "ns/op\t     400 B/op\t       5 allocs/op",
            "extra": "541792 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - ns/op",
            "value": 2119,
            "unit": "ns/op",
            "extra": "541792 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - B/op",
            "value": 400,
            "unit": "B/op",
            "extra": "541792 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "541792 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect",
            "value": 216409,
            "unit": "ns/op\t     168 B/op\t       3 allocs/op",
            "extra": "5799 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - ns/op",
            "value": 216409,
            "unit": "ns/op",
            "extra": "5799 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - B/op",
            "value": 168,
            "unit": "B/op",
            "extra": "5799 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "5799 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument",
            "value": 1300,
            "unit": "ns/op\t     336 B/op\t       2 allocs/op",
            "extra": "883904 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - ns/op",
            "value": 1300,
            "unit": "ns/op",
            "extra": "883904 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - B/op",
            "value": 336,
            "unit": "B/op",
            "extra": "883904 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "883904 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime",
            "value": 1270,
            "unit": "ns/op\t     336 B/op\t       2 allocs/op",
            "extra": "920618 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - ns/op",
            "value": 1270,
            "unit": "ns/op",
            "extra": "920618 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - B/op",
            "value": 336,
            "unit": "B/op",
            "extra": "920618 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "920618 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Hermes Agent",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "committer": {
            "name": "Hermes Agent",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "id": "804e620a4d8c5e541c50e5c2948a49400fbfa70c",
          "message": "docs: correct overclaimed perf number in formatUUIDv7 doc comment\n\nThe previous wording said 'On a hot path this is ~5x faster' but the\nend-to-end GenerateUID improvement measured in the perf commit was\n~8% (345ns -> 318ns), with the CSPRNG syscall being the dominant cost.\nThe 5x figure would only apply to formatUUIDv7 in isolation, not the\nhot path it sits inside.\n\nReword to distinguish the microbenchmark claim from the end-to-end\nresult, and to acknowledge the CSPRNG syscall as the bottleneck.\n\nNo code change, no behavior change.",
          "timestamp": "2026-06-18T04:50:36Z",
          "url": "https://github.com/inful/mdid/commit/804e620a4d8c5e541c50e5c2948a49400fbfa70c"
        },
        "date": 1782103341631,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkGenerateUID",
            "value": 179.2,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "6717640 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 179.2,
            "unit": "ns/op",
            "extra": "6717640 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "6717640 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "6717640 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 25270,
            "unit": "ns/op\t   39063 B/op\t     170 allocs/op",
            "extra": "47563 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 25270,
            "unit": "ns/op",
            "extra": "47563 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 39063,
            "unit": "B/op",
            "extra": "47563 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 170,
            "unit": "allocs/op",
            "extra": "47563 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 11234,
            "unit": "ns/op\t    9849 B/op\t      89 allocs/op",
            "extra": "106748 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 11234,
            "unit": "ns/op",
            "extra": "106748 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 9849,
            "unit": "B/op",
            "extra": "106748 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 89,
            "unit": "allocs/op",
            "extra": "106748 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID",
            "value": 500141,
            "unit": "ns/op\t   22284 B/op\t     102 allocs/op",
            "extra": "2007 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - ns/op",
            "value": 500141,
            "unit": "ns/op",
            "extra": "2007 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - B/op",
            "value": 22284,
            "unit": "B/op",
            "extra": "2007 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - allocs/op",
            "value": 102,
            "unit": "allocs/op",
            "extra": "2007 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID",
            "value": 54376,
            "unit": "ns/op\t   16755 B/op\t      94 allocs/op",
            "extra": "22142 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - ns/op",
            "value": 54376,
            "unit": "ns/op",
            "extra": "22142 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - B/op",
            "value": 16755,
            "unit": "B/op",
            "extra": "22142 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - allocs/op",
            "value": 94,
            "unit": "allocs/op",
            "extra": "22142 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected",
            "value": 2362,
            "unit": "ns/op\t     400 B/op\t       5 allocs/op",
            "extra": "484671 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - ns/op",
            "value": 2362,
            "unit": "ns/op",
            "extra": "484671 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - B/op",
            "value": 400,
            "unit": "B/op",
            "extra": "484671 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "484671 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect",
            "value": 136437,
            "unit": "ns/op\t     168 B/op\t       3 allocs/op",
            "extra": "9291 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - ns/op",
            "value": 136437,
            "unit": "ns/op",
            "extra": "9291 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - B/op",
            "value": 168,
            "unit": "B/op",
            "extra": "9291 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "9291 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument",
            "value": 861.6,
            "unit": "ns/op\t     336 B/op\t       2 allocs/op",
            "extra": "1373587 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - ns/op",
            "value": 861.6,
            "unit": "ns/op",
            "extra": "1373587 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - B/op",
            "value": 336,
            "unit": "B/op",
            "extra": "1373587 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "1373587 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime",
            "value": 803.6,
            "unit": "ns/op\t     336 B/op\t       2 allocs/op",
            "extra": "1482159 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - ns/op",
            "value": 803.6,
            "unit": "ns/op",
            "extra": "1482159 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - B/op",
            "value": 336,
            "unit": "B/op",
            "extra": "1482159 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "1482159 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Hermes Agent",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "committer": {
            "name": "Hermes Agent",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "id": "804e620a4d8c5e541c50e5c2948a49400fbfa70c",
          "message": "docs: correct overclaimed perf number in formatUUIDv7 doc comment\n\nThe previous wording said 'On a hot path this is ~5x faster' but the\nend-to-end GenerateUID improvement measured in the perf commit was\n~8% (345ns -> 318ns), with the CSPRNG syscall being the dominant cost.\nThe 5x figure would only apply to formatUUIDv7 in isolation, not the\nhot path it sits inside.\n\nReword to distinguish the microbenchmark claim from the end-to-end\nresult, and to acknowledge the CSPRNG syscall as the bottleneck.\n\nNo code change, no behavior change.",
          "timestamp": "2026-06-18T04:50:36Z",
          "url": "https://github.com/inful/mdid/commit/804e620a4d8c5e541c50e5c2948a49400fbfa70c"
        },
        "date": 1782708020696,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkGenerateUID",
            "value": 170.7,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "6482064 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 170.7,
            "unit": "ns/op",
            "extra": "6482064 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "6482064 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "6482064 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 27768,
            "unit": "ns/op\t   39063 B/op\t     170 allocs/op",
            "extra": "42718 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 27768,
            "unit": "ns/op",
            "extra": "42718 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 39063,
            "unit": "B/op",
            "extra": "42718 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 170,
            "unit": "allocs/op",
            "extra": "42718 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 12075,
            "unit": "ns/op\t    9849 B/op\t      89 allocs/op",
            "extra": "100413 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 12075,
            "unit": "ns/op",
            "extra": "100413 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 9849,
            "unit": "B/op",
            "extra": "100413 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 89,
            "unit": "allocs/op",
            "extra": "100413 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID",
            "value": 695311,
            "unit": "ns/op\t   22284 B/op\t     102 allocs/op",
            "extra": "1635 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - ns/op",
            "value": 695311,
            "unit": "ns/op",
            "extra": "1635 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - B/op",
            "value": 22284,
            "unit": "B/op",
            "extra": "1635 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - allocs/op",
            "value": 102,
            "unit": "allocs/op",
            "extra": "1635 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID",
            "value": 56939,
            "unit": "ns/op\t   16755 B/op\t      94 allocs/op",
            "extra": "20965 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - ns/op",
            "value": 56939,
            "unit": "ns/op",
            "extra": "20965 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - B/op",
            "value": 16755,
            "unit": "B/op",
            "extra": "20965 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - allocs/op",
            "value": 94,
            "unit": "allocs/op",
            "extra": "20965 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected",
            "value": 2133,
            "unit": "ns/op\t     400 B/op\t       5 allocs/op",
            "extra": "523237 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - ns/op",
            "value": 2133,
            "unit": "ns/op",
            "extra": "523237 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - B/op",
            "value": 400,
            "unit": "B/op",
            "extra": "523237 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "523237 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect",
            "value": 194891,
            "unit": "ns/op\t     168 B/op\t       3 allocs/op",
            "extra": "5707 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - ns/op",
            "value": 194891,
            "unit": "ns/op",
            "extra": "5707 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - B/op",
            "value": 168,
            "unit": "B/op",
            "extra": "5707 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "5707 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument",
            "value": 1674,
            "unit": "ns/op\t     336 B/op\t       2 allocs/op",
            "extra": "792711 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - ns/op",
            "value": 1674,
            "unit": "ns/op",
            "extra": "792711 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - B/op",
            "value": 336,
            "unit": "B/op",
            "extra": "792711 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "792711 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime",
            "value": 1506,
            "unit": "ns/op\t     336 B/op\t       2 allocs/op",
            "extra": "798346 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - ns/op",
            "value": 1506,
            "unit": "ns/op",
            "extra": "798346 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - B/op",
            "value": 336,
            "unit": "B/op",
            "extra": "798346 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "798346 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Hermes Agent",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "committer": {
            "name": "Hermes Agent",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "id": "804e620a4d8c5e541c50e5c2948a49400fbfa70c",
          "message": "docs: correct overclaimed perf number in formatUUIDv7 doc comment\n\nThe previous wording said 'On a hot path this is ~5x faster' but the\nend-to-end GenerateUID improvement measured in the perf commit was\n~8% (345ns -> 318ns), with the CSPRNG syscall being the dominant cost.\nThe 5x figure would only apply to formatUUIDv7 in isolation, not the\nhot path it sits inside.\n\nReword to distinguish the microbenchmark claim from the end-to-end\nresult, and to acknowledge the CSPRNG syscall as the bottleneck.\n\nNo code change, no behavior change.",
          "timestamp": "2026-06-18T04:50:36Z",
          "url": "https://github.com/inful/mdid/commit/804e620a4d8c5e541c50e5c2948a49400fbfa70c"
        },
        "date": 1783312542592,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkGenerateUID",
            "value": 171.5,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "6903273 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 171.5,
            "unit": "ns/op",
            "extra": "6903273 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "6903273 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "6903273 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 27532,
            "unit": "ns/op\t   39063 B/op\t     170 allocs/op",
            "extra": "43312 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 27532,
            "unit": "ns/op",
            "extra": "43312 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 39063,
            "unit": "B/op",
            "extra": "43312 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 170,
            "unit": "allocs/op",
            "extra": "43312 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 11917,
            "unit": "ns/op\t    9849 B/op\t      89 allocs/op",
            "extra": "100706 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 11917,
            "unit": "ns/op",
            "extra": "100706 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 9849,
            "unit": "B/op",
            "extra": "100706 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 89,
            "unit": "allocs/op",
            "extra": "100706 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID",
            "value": 658073,
            "unit": "ns/op\t   22284 B/op\t     102 allocs/op",
            "extra": "1706 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - ns/op",
            "value": 658073,
            "unit": "ns/op",
            "extra": "1706 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - B/op",
            "value": 22284,
            "unit": "B/op",
            "extra": "1706 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - allocs/op",
            "value": 102,
            "unit": "allocs/op",
            "extra": "1706 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID",
            "value": 57383,
            "unit": "ns/op\t   16755 B/op\t      94 allocs/op",
            "extra": "20574 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - ns/op",
            "value": 57383,
            "unit": "ns/op",
            "extra": "20574 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - B/op",
            "value": 16755,
            "unit": "B/op",
            "extra": "20574 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - allocs/op",
            "value": 94,
            "unit": "allocs/op",
            "extra": "20574 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected",
            "value": 2136,
            "unit": "ns/op\t     400 B/op\t       5 allocs/op",
            "extra": "546814 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - ns/op",
            "value": 2136,
            "unit": "ns/op",
            "extra": "546814 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - B/op",
            "value": 400,
            "unit": "B/op",
            "extra": "546814 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "546814 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect",
            "value": 188015,
            "unit": "ns/op\t     168 B/op\t       3 allocs/op",
            "extra": "6444 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - ns/op",
            "value": 188015,
            "unit": "ns/op",
            "extra": "6444 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - B/op",
            "value": 168,
            "unit": "B/op",
            "extra": "6444 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "6444 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument",
            "value": 1688,
            "unit": "ns/op\t     336 B/op\t       2 allocs/op",
            "extra": "871093 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - ns/op",
            "value": 1688,
            "unit": "ns/op",
            "extra": "871093 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - B/op",
            "value": 336,
            "unit": "B/op",
            "extra": "871093 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "871093 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime",
            "value": 1595,
            "unit": "ns/op\t     336 B/op\t       2 allocs/op",
            "extra": "963410 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - ns/op",
            "value": 1595,
            "unit": "ns/op",
            "extra": "963410 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - B/op",
            "value": 336,
            "unit": "B/op",
            "extra": "963410 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "963410 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Hermes Agent",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "committer": {
            "name": "Hermes Agent",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "id": "804e620a4d8c5e541c50e5c2948a49400fbfa70c",
          "message": "docs: correct overclaimed perf number in formatUUIDv7 doc comment\n\nThe previous wording said 'On a hot path this is ~5x faster' but the\nend-to-end GenerateUID improvement measured in the perf commit was\n~8% (345ns -> 318ns), with the CSPRNG syscall being the dominant cost.\nThe 5x figure would only apply to formatUUIDv7 in isolation, not the\nhot path it sits inside.\n\nReword to distinguish the microbenchmark claim from the end-to-end\nresult, and to acknowledge the CSPRNG syscall as the bottleneck.\n\nNo code change, no behavior change.",
          "timestamp": "2026-06-18T04:50:36Z",
          "url": "https://github.com/inful/mdid/commit/804e620a4d8c5e541c50e5c2948a49400fbfa70c"
        },
        "date": 1783916447983,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkGenerateUID",
            "value": 158,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "7222362 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 158,
            "unit": "ns/op",
            "extra": "7222362 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "7222362 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "7222362 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 25810,
            "unit": "ns/op\t   39063 B/op\t     170 allocs/op",
            "extra": "45702 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 25810,
            "unit": "ns/op",
            "extra": "45702 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 39063,
            "unit": "B/op",
            "extra": "45702 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 170,
            "unit": "allocs/op",
            "extra": "45702 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 11034,
            "unit": "ns/op\t    9849 B/op\t      89 allocs/op",
            "extra": "109628 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 11034,
            "unit": "ns/op",
            "extra": "109628 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 9849,
            "unit": "B/op",
            "extra": "109628 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 89,
            "unit": "allocs/op",
            "extra": "109628 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID",
            "value": 424415,
            "unit": "ns/op\t   22284 B/op\t     102 allocs/op",
            "extra": "2476 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - ns/op",
            "value": 424415,
            "unit": "ns/op",
            "extra": "2476 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - B/op",
            "value": 22284,
            "unit": "B/op",
            "extra": "2476 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - allocs/op",
            "value": 102,
            "unit": "allocs/op",
            "extra": "2476 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID",
            "value": 37917,
            "unit": "ns/op\t   16755 B/op\t      94 allocs/op",
            "extra": "31587 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - ns/op",
            "value": 37917,
            "unit": "ns/op",
            "extra": "31587 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - B/op",
            "value": 16755,
            "unit": "B/op",
            "extra": "31587 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - allocs/op",
            "value": 94,
            "unit": "allocs/op",
            "extra": "31587 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected",
            "value": 1076,
            "unit": "ns/op\t     400 B/op\t       5 allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - ns/op",
            "value": 1076,
            "unit": "ns/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - B/op",
            "value": 400,
            "unit": "B/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect",
            "value": 128280,
            "unit": "ns/op\t     168 B/op\t       3 allocs/op",
            "extra": "8938 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - ns/op",
            "value": 128280,
            "unit": "ns/op",
            "extra": "8938 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - B/op",
            "value": 168,
            "unit": "B/op",
            "extra": "8938 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "8938 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument",
            "value": 952.2,
            "unit": "ns/op\t     336 B/op\t       2 allocs/op",
            "extra": "1263202 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - ns/op",
            "value": 952.2,
            "unit": "ns/op",
            "extra": "1263202 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - B/op",
            "value": 336,
            "unit": "B/op",
            "extra": "1263202 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "1263202 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime",
            "value": 893.5,
            "unit": "ns/op\t     336 B/op\t       2 allocs/op",
            "extra": "1335753 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - ns/op",
            "value": 893.5,
            "unit": "ns/op",
            "extra": "1335753 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - B/op",
            "value": 336,
            "unit": "B/op",
            "extra": "1335753 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "1335753 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Hermes Agent",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "committer": {
            "name": "Hermes Agent",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "id": "804e620a4d8c5e541c50e5c2948a49400fbfa70c",
          "message": "docs: correct overclaimed perf number in formatUUIDv7 doc comment\n\nThe previous wording said 'On a hot path this is ~5x faster' but the\nend-to-end GenerateUID improvement measured in the perf commit was\n~8% (345ns -> 318ns), with the CSPRNG syscall being the dominant cost.\nThe 5x figure would only apply to formatUUIDv7 in isolation, not the\nhot path it sits inside.\n\nReword to distinguish the microbenchmark claim from the end-to-end\nresult, and to acknowledge the CSPRNG syscall as the bottleneck.\n\nNo code change, no behavior change.",
          "timestamp": "2026-06-18T04:50:36Z",
          "url": "https://github.com/inful/mdid/commit/804e620a4d8c5e541c50e5c2948a49400fbfa70c"
        },
        "date": 1784521401839,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkGenerateUID",
            "value": 199.8,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "5358396 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 199.8,
            "unit": "ns/op",
            "extra": "5358396 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "5358396 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "5358396 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 26921,
            "unit": "ns/op\t   39063 B/op\t     170 allocs/op",
            "extra": "44397 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 26921,
            "unit": "ns/op",
            "extra": "44397 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 39063,
            "unit": "B/op",
            "extra": "44397 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 170,
            "unit": "allocs/op",
            "extra": "44397 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 11686,
            "unit": "ns/op\t    9849 B/op\t      89 allocs/op",
            "extra": "102410 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 11686,
            "unit": "ns/op",
            "extra": "102410 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 9849,
            "unit": "B/op",
            "extra": "102410 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 89,
            "unit": "allocs/op",
            "extra": "102410 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID",
            "value": 628674,
            "unit": "ns/op\t   22284 B/op\t     102 allocs/op",
            "extra": "1842 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - ns/op",
            "value": 628674,
            "unit": "ns/op",
            "extra": "1842 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - B/op",
            "value": 22284,
            "unit": "B/op",
            "extra": "1842 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - allocs/op",
            "value": 102,
            "unit": "allocs/op",
            "extra": "1842 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID",
            "value": 51359,
            "unit": "ns/op\t   16755 B/op\t      94 allocs/op",
            "extra": "23186 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - ns/op",
            "value": 51359,
            "unit": "ns/op",
            "extra": "23186 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - B/op",
            "value": 16755,
            "unit": "B/op",
            "extra": "23186 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - allocs/op",
            "value": 94,
            "unit": "allocs/op",
            "extra": "23186 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected",
            "value": 2077,
            "unit": "ns/op\t     400 B/op\t       5 allocs/op",
            "extra": "524382 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - ns/op",
            "value": 2077,
            "unit": "ns/op",
            "extra": "524382 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - B/op",
            "value": 400,
            "unit": "B/op",
            "extra": "524382 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "524382 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect",
            "value": 216159,
            "unit": "ns/op\t     168 B/op\t       3 allocs/op",
            "extra": "6187 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - ns/op",
            "value": 216159,
            "unit": "ns/op",
            "extra": "6187 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - B/op",
            "value": 168,
            "unit": "B/op",
            "extra": "6187 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "6187 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument",
            "value": 1052,
            "unit": "ns/op\t     336 B/op\t       2 allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - ns/op",
            "value": 1052,
            "unit": "ns/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - B/op",
            "value": 336,
            "unit": "B/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime",
            "value": 997.1,
            "unit": "ns/op\t     336 B/op\t       2 allocs/op",
            "extra": "1203364 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - ns/op",
            "value": 997.1,
            "unit": "ns/op",
            "extra": "1203364 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - B/op",
            "value": 336,
            "unit": "B/op",
            "extra": "1203364 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "1203364 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Hermes Agent",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "committer": {
            "name": "Hermes Agent",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "id": "804e620a4d8c5e541c50e5c2948a49400fbfa70c",
          "message": "docs: correct overclaimed perf number in formatUUIDv7 doc comment\n\nThe previous wording said 'On a hot path this is ~5x faster' but the\nend-to-end GenerateUID improvement measured in the perf commit was\n~8% (345ns -> 318ns), with the CSPRNG syscall being the dominant cost.\nThe 5x figure would only apply to formatUUIDv7 in isolation, not the\nhot path it sits inside.\n\nReword to distinguish the microbenchmark claim from the end-to-end\nresult, and to acknowledge the CSPRNG syscall as the bottleneck.\n\nNo code change, no behavior change.",
          "timestamp": "2026-06-18T04:50:36Z",
          "url": "https://github.com/inful/mdid/commit/804e620a4d8c5e541c50e5c2948a49400fbfa70c"
        },
        "date": 1785126202235,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkGenerateUID",
            "value": 193.8,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "6222766 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 193.8,
            "unit": "ns/op",
            "extra": "6222766 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "6222766 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "6222766 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 32626,
            "unit": "ns/op\t   39063 B/op\t     170 allocs/op",
            "extra": "33066 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 32626,
            "unit": "ns/op",
            "extra": "33066 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 39063,
            "unit": "B/op",
            "extra": "33066 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 170,
            "unit": "allocs/op",
            "extra": "33066 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 10771,
            "unit": "ns/op\t    9849 B/op\t      89 allocs/op",
            "extra": "113335 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 10771,
            "unit": "ns/op",
            "extra": "113335 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 9849,
            "unit": "B/op",
            "extra": "113335 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 89,
            "unit": "allocs/op",
            "extra": "113335 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID",
            "value": 520087,
            "unit": "ns/op\t   22284 B/op\t     102 allocs/op",
            "extra": "2152 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - ns/op",
            "value": 520087,
            "unit": "ns/op",
            "extra": "2152 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - B/op",
            "value": 22284,
            "unit": "B/op",
            "extra": "2152 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - allocs/op",
            "value": 102,
            "unit": "allocs/op",
            "extra": "2152 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID",
            "value": 53089,
            "unit": "ns/op\t   16755 B/op\t      94 allocs/op",
            "extra": "22604 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - ns/op",
            "value": 53089,
            "unit": "ns/op",
            "extra": "22604 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - B/op",
            "value": 16755,
            "unit": "B/op",
            "extra": "22604 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - allocs/op",
            "value": 94,
            "unit": "allocs/op",
            "extra": "22604 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected",
            "value": 2360,
            "unit": "ns/op\t     400 B/op\t       5 allocs/op",
            "extra": "457752 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - ns/op",
            "value": 2360,
            "unit": "ns/op",
            "extra": "457752 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - B/op",
            "value": 400,
            "unit": "B/op",
            "extra": "457752 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "457752 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect",
            "value": 123895,
            "unit": "ns/op\t     168 B/op\t       3 allocs/op",
            "extra": "9129 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - ns/op",
            "value": 123895,
            "unit": "ns/op",
            "extra": "9129 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - B/op",
            "value": 168,
            "unit": "B/op",
            "extra": "9129 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "9129 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument",
            "value": 795.8,
            "unit": "ns/op\t     336 B/op\t       2 allocs/op",
            "extra": "1499564 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - ns/op",
            "value": 795.8,
            "unit": "ns/op",
            "extra": "1499564 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - B/op",
            "value": 336,
            "unit": "B/op",
            "extra": "1499564 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "1499564 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime",
            "value": 739.1,
            "unit": "ns/op\t     336 B/op\t       2 allocs/op",
            "extra": "1608830 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - ns/op",
            "value": 739.1,
            "unit": "ns/op",
            "extra": "1608830 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - B/op",
            "value": 336,
            "unit": "B/op",
            "extra": "1608830 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "1608830 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Hermes Agent",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "committer": {
            "name": "Hermes Agent",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "id": "804e620a4d8c5e541c50e5c2948a49400fbfa70c",
          "message": "docs: correct overclaimed perf number in formatUUIDv7 doc comment\n\nThe previous wording said 'On a hot path this is ~5x faster' but the\nend-to-end GenerateUID improvement measured in the perf commit was\n~8% (345ns -> 318ns), with the CSPRNG syscall being the dominant cost.\nThe 5x figure would only apply to formatUUIDv7 in isolation, not the\nhot path it sits inside.\n\nReword to distinguish the microbenchmark claim from the end-to-end\nresult, and to acknowledge the CSPRNG syscall as the bottleneck.\n\nNo code change, no behavior change.",
          "timestamp": "2026-06-18T04:50:36Z",
          "url": "https://github.com/inful/mdid/commit/804e620a4d8c5e541c50e5c2948a49400fbfa70c"
        },
        "date": 1785730778862,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkGenerateUID",
            "value": 169.9,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "7087140 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 169.9,
            "unit": "ns/op",
            "extra": "7087140 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "7087140 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "7087140 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 26903,
            "unit": "ns/op\t   39063 B/op\t     170 allocs/op",
            "extra": "44104 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 26903,
            "unit": "ns/op",
            "extra": "44104 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 39063,
            "unit": "B/op",
            "extra": "44104 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 170,
            "unit": "allocs/op",
            "extra": "44104 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 12549,
            "unit": "ns/op\t    9849 B/op\t      89 allocs/op",
            "extra": "102064 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 12549,
            "unit": "ns/op",
            "extra": "102064 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 9849,
            "unit": "B/op",
            "extra": "102064 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 89,
            "unit": "allocs/op",
            "extra": "102064 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID",
            "value": 744503,
            "unit": "ns/op\t   22284 B/op\t     102 allocs/op",
            "extra": "1808 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - ns/op",
            "value": 744503,
            "unit": "ns/op",
            "extra": "1808 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - B/op",
            "value": 22284,
            "unit": "B/op",
            "extra": "1808 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - allocs/op",
            "value": 102,
            "unit": "allocs/op",
            "extra": "1808 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID",
            "value": 53126,
            "unit": "ns/op\t   16755 B/op\t      94 allocs/op",
            "extra": "22861 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - ns/op",
            "value": 53126,
            "unit": "ns/op",
            "extra": "22861 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - B/op",
            "value": 16755,
            "unit": "B/op",
            "extra": "22861 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - allocs/op",
            "value": 94,
            "unit": "allocs/op",
            "extra": "22861 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected",
            "value": 2062,
            "unit": "ns/op\t     400 B/op\t       5 allocs/op",
            "extra": "558945 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - ns/op",
            "value": 2062,
            "unit": "ns/op",
            "extra": "558945 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - B/op",
            "value": 400,
            "unit": "B/op",
            "extra": "558945 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "558945 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect",
            "value": 264359,
            "unit": "ns/op\t     168 B/op\t       3 allocs/op",
            "extra": "6009 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - ns/op",
            "value": 264359,
            "unit": "ns/op",
            "extra": "6009 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - B/op",
            "value": 168,
            "unit": "B/op",
            "extra": "6009 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "6009 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument",
            "value": 1118,
            "unit": "ns/op\t     336 B/op\t       2 allocs/op",
            "extra": "978814 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - ns/op",
            "value": 1118,
            "unit": "ns/op",
            "extra": "978814 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - B/op",
            "value": 336,
            "unit": "B/op",
            "extra": "978814 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "978814 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime",
            "value": 1060,
            "unit": "ns/op\t     336 B/op\t       2 allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - ns/op",
            "value": 1060,
            "unit": "ns/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - B/op",
            "value": 336,
            "unit": "B/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "1000000 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Hermes Agent",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "committer": {
            "name": "Hermes Agent",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "id": "804e620a4d8c5e541c50e5c2948a49400fbfa70c",
          "message": "docs: correct overclaimed perf number in formatUUIDv7 doc comment\n\nThe previous wording said 'On a hot path this is ~5x faster' but the\nend-to-end GenerateUID improvement measured in the perf commit was\n~8% (345ns -> 318ns), with the CSPRNG syscall being the dominant cost.\nThe 5x figure would only apply to formatUUIDv7 in isolation, not the\nhot path it sits inside.\n\nReword to distinguish the microbenchmark claim from the end-to-end\nresult, and to acknowledge the CSPRNG syscall as the bottleneck.\n\nNo code change, no behavior change.",
          "timestamp": "2026-06-18T04:50:36Z",
          "url": "https://github.com/inful/mdid/commit/804e620a4d8c5e541c50e5c2948a49400fbfa70c"
        },
        "date": 1786333300047,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkGenerateUID",
            "value": 173.4,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "6053560 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 173.4,
            "unit": "ns/op",
            "extra": "6053560 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "6053560 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "6053560 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 27967,
            "unit": "ns/op\t   39063 B/op\t     170 allocs/op",
            "extra": "42414 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 27967,
            "unit": "ns/op",
            "extra": "42414 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 39063,
            "unit": "B/op",
            "extra": "42414 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 170,
            "unit": "allocs/op",
            "extra": "42414 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 12089,
            "unit": "ns/op\t    9849 B/op\t      89 allocs/op",
            "extra": "98983 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 12089,
            "unit": "ns/op",
            "extra": "98983 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 9849,
            "unit": "B/op",
            "extra": "98983 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 89,
            "unit": "allocs/op",
            "extra": "98983 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID",
            "value": 872592,
            "unit": "ns/op\t   22284 B/op\t     102 allocs/op",
            "extra": "1428 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - ns/op",
            "value": 872592,
            "unit": "ns/op",
            "extra": "1428 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - B/op",
            "value": 22284,
            "unit": "B/op",
            "extra": "1428 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - allocs/op",
            "value": 102,
            "unit": "allocs/op",
            "extra": "1428 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID",
            "value": 55725,
            "unit": "ns/op\t   16755 B/op\t      94 allocs/op",
            "extra": "21232 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - ns/op",
            "value": 55725,
            "unit": "ns/op",
            "extra": "21232 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - B/op",
            "value": 16755,
            "unit": "B/op",
            "extra": "21232 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - allocs/op",
            "value": 94,
            "unit": "allocs/op",
            "extra": "21232 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected",
            "value": 2139,
            "unit": "ns/op\t     400 B/op\t       5 allocs/op",
            "extra": "518535 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - ns/op",
            "value": 2139,
            "unit": "ns/op",
            "extra": "518535 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - B/op",
            "value": 400,
            "unit": "B/op",
            "extra": "518535 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "518535 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect",
            "value": 263043,
            "unit": "ns/op\t     168 B/op\t       3 allocs/op",
            "extra": "5431 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - ns/op",
            "value": 263043,
            "unit": "ns/op",
            "extra": "5431 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - B/op",
            "value": 168,
            "unit": "B/op",
            "extra": "5431 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "5431 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument",
            "value": 1212,
            "unit": "ns/op\t     336 B/op\t       2 allocs/op",
            "extra": "987714 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - ns/op",
            "value": 1212,
            "unit": "ns/op",
            "extra": "987714 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - B/op",
            "value": 336,
            "unit": "B/op",
            "extra": "987714 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "987714 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime",
            "value": 1160,
            "unit": "ns/op\t     336 B/op\t       2 allocs/op",
            "extra": "883780 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - ns/op",
            "value": 1160,
            "unit": "ns/op",
            "extra": "883780 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - B/op",
            "value": 336,
            "unit": "B/op",
            "extra": "883780 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "883780 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Hermes Agent",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "committer": {
            "name": "Hermes Agent",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "id": "804e620a4d8c5e541c50e5c2948a49400fbfa70c",
          "message": "docs: correct overclaimed perf number in formatUUIDv7 doc comment\n\nThe previous wording said 'On a hot path this is ~5x faster' but the\nend-to-end GenerateUID improvement measured in the perf commit was\n~8% (345ns -> 318ns), with the CSPRNG syscall being the dominant cost.\nThe 5x figure would only apply to formatUUIDv7 in isolation, not the\nhot path it sits inside.\n\nReword to distinguish the microbenchmark claim from the end-to-end\nresult, and to acknowledge the CSPRNG syscall as the bottleneck.\n\nNo code change, no behavior change.",
          "timestamp": "2026-06-18T04:50:36Z",
          "url": "https://github.com/inful/mdid/commit/804e620a4d8c5e541c50e5c2948a49400fbfa70c"
        },
        "date": 1786937100353,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkGenerateUID",
            "value": 167.4,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "7015692 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 167.4,
            "unit": "ns/op",
            "extra": "7015692 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "7015692 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "7015692 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 27407,
            "unit": "ns/op\t   39063 B/op\t     170 allocs/op",
            "extra": "44222 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 27407,
            "unit": "ns/op",
            "extra": "44222 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 39063,
            "unit": "B/op",
            "extra": "44222 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 170,
            "unit": "allocs/op",
            "extra": "44222 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 11667,
            "unit": "ns/op\t    9849 B/op\t      89 allocs/op",
            "extra": "102602 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 11667,
            "unit": "ns/op",
            "extra": "102602 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 9849,
            "unit": "B/op",
            "extra": "102602 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 89,
            "unit": "allocs/op",
            "extra": "102602 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID",
            "value": 604066,
            "unit": "ns/op\t   22284 B/op\t     102 allocs/op",
            "extra": "1978 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - ns/op",
            "value": 604066,
            "unit": "ns/op",
            "extra": "1978 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - B/op",
            "value": 22284,
            "unit": "B/op",
            "extra": "1978 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - allocs/op",
            "value": 102,
            "unit": "allocs/op",
            "extra": "1978 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID",
            "value": 55969,
            "unit": "ns/op\t   16755 B/op\t      94 allocs/op",
            "extra": "21334 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - ns/op",
            "value": 55969,
            "unit": "ns/op",
            "extra": "21334 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - B/op",
            "value": 16755,
            "unit": "B/op",
            "extra": "21334 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - allocs/op",
            "value": 94,
            "unit": "allocs/op",
            "extra": "21334 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected",
            "value": 2042,
            "unit": "ns/op\t     400 B/op\t       5 allocs/op",
            "extra": "539666 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - ns/op",
            "value": 2042,
            "unit": "ns/op",
            "extra": "539666 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - B/op",
            "value": 400,
            "unit": "B/op",
            "extra": "539666 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "539666 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect",
            "value": 177838,
            "unit": "ns/op\t     168 B/op\t       3 allocs/op",
            "extra": "6933 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - ns/op",
            "value": 177838,
            "unit": "ns/op",
            "extra": "6933 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - B/op",
            "value": 168,
            "unit": "B/op",
            "extra": "6933 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "6933 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument",
            "value": 1539,
            "unit": "ns/op\t     336 B/op\t       2 allocs/op",
            "extra": "830823 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - ns/op",
            "value": 1539,
            "unit": "ns/op",
            "extra": "830823 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - B/op",
            "value": 336,
            "unit": "B/op",
            "extra": "830823 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "830823 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime",
            "value": 1511,
            "unit": "ns/op\t     336 B/op\t       2 allocs/op",
            "extra": "827727 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - ns/op",
            "value": 1511,
            "unit": "ns/op",
            "extra": "827727 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - B/op",
            "value": 336,
            "unit": "B/op",
            "extra": "827727 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "827727 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Hermes Agent",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "committer": {
            "name": "Hermes Agent",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "id": "804e620a4d8c5e541c50e5c2948a49400fbfa70c",
          "message": "docs: correct overclaimed perf number in formatUUIDv7 doc comment\n\nThe previous wording said 'On a hot path this is ~5x faster' but the\nend-to-end GenerateUID improvement measured in the perf commit was\n~8% (345ns -> 318ns), with the CSPRNG syscall being the dominant cost.\nThe 5x figure would only apply to formatUUIDv7 in isolation, not the\nhot path it sits inside.\n\nReword to distinguish the microbenchmark claim from the end-to-end\nresult, and to acknowledge the CSPRNG syscall as the bottleneck.\n\nNo code change, no behavior change.",
          "timestamp": "2026-06-18T04:50:36Z",
          "url": "https://github.com/inful/mdid/commit/804e620a4d8c5e541c50e5c2948a49400fbfa70c"
        },
        "date": 1787542050560,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkGenerateUID",
            "value": 166.7,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "7164558 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 166.7,
            "unit": "ns/op",
            "extra": "7164558 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "7164558 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "7164558 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 27730,
            "unit": "ns/op\t   39063 B/op\t     170 allocs/op",
            "extra": "42829 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 27730,
            "unit": "ns/op",
            "extra": "42829 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 39063,
            "unit": "B/op",
            "extra": "42829 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 170,
            "unit": "allocs/op",
            "extra": "42829 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 12038,
            "unit": "ns/op\t    9849 B/op\t      89 allocs/op",
            "extra": "98775 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 12038,
            "unit": "ns/op",
            "extra": "98775 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 9849,
            "unit": "B/op",
            "extra": "98775 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 89,
            "unit": "allocs/op",
            "extra": "98775 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID",
            "value": 631728,
            "unit": "ns/op\t   22284 B/op\t     102 allocs/op",
            "extra": "1826 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - ns/op",
            "value": 631728,
            "unit": "ns/op",
            "extra": "1826 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - B/op",
            "value": 22284,
            "unit": "B/op",
            "extra": "1826 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - allocs/op",
            "value": 102,
            "unit": "allocs/op",
            "extra": "1826 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID",
            "value": 58967,
            "unit": "ns/op\t   16755 B/op\t      94 allocs/op",
            "extra": "20361 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - ns/op",
            "value": 58967,
            "unit": "ns/op",
            "extra": "20361 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - B/op",
            "value": 16755,
            "unit": "B/op",
            "extra": "20361 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - allocs/op",
            "value": 94,
            "unit": "allocs/op",
            "extra": "20361 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected",
            "value": 2101,
            "unit": "ns/op\t     400 B/op\t       5 allocs/op",
            "extra": "555668 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - ns/op",
            "value": 2101,
            "unit": "ns/op",
            "extra": "555668 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - B/op",
            "value": 400,
            "unit": "B/op",
            "extra": "555668 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "555668 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect",
            "value": 181252,
            "unit": "ns/op\t     168 B/op\t       3 allocs/op",
            "extra": "6853 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - ns/op",
            "value": 181252,
            "unit": "ns/op",
            "extra": "6853 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - B/op",
            "value": 168,
            "unit": "B/op",
            "extra": "6853 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "6853 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument",
            "value": 1589,
            "unit": "ns/op\t     336 B/op\t       2 allocs/op",
            "extra": "720170 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - ns/op",
            "value": 1589,
            "unit": "ns/op",
            "extra": "720170 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - B/op",
            "value": 336,
            "unit": "B/op",
            "extra": "720170 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "720170 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime",
            "value": 1528,
            "unit": "ns/op\t     336 B/op\t       2 allocs/op",
            "extra": "975824 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - ns/op",
            "value": 1528,
            "unit": "ns/op",
            "extra": "975824 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - B/op",
            "value": 336,
            "unit": "B/op",
            "extra": "975824 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "975824 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Hermes Agent",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "committer": {
            "name": "Hermes Agent",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "id": "804e620a4d8c5e541c50e5c2948a49400fbfa70c",
          "message": "docs: correct overclaimed perf number in formatUUIDv7 doc comment\n\nThe previous wording said 'On a hot path this is ~5x faster' but the\nend-to-end GenerateUID improvement measured in the perf commit was\n~8% (345ns -> 318ns), with the CSPRNG syscall being the dominant cost.\nThe 5x figure would only apply to formatUUIDv7 in isolation, not the\nhot path it sits inside.\n\nReword to distinguish the microbenchmark claim from the end-to-end\nresult, and to acknowledge the CSPRNG syscall as the bottleneck.\n\nNo code change, no behavior change.",
          "timestamp": "2026-06-18T04:50:36Z",
          "url": "https://github.com/inful/mdid/commit/804e620a4d8c5e541c50e5c2948a49400fbfa70c"
        },
        "date": 1788146701351,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkGenerateUID",
            "value": 170.6,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "6591726 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 170.6,
            "unit": "ns/op",
            "extra": "6591726 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "6591726 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "6591726 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 29058,
            "unit": "ns/op\t   39063 B/op\t     170 allocs/op",
            "extra": "38238 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 29058,
            "unit": "ns/op",
            "extra": "38238 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 39063,
            "unit": "B/op",
            "extra": "38238 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 170,
            "unit": "allocs/op",
            "extra": "38238 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 11976,
            "unit": "ns/op\t    9849 B/op\t      89 allocs/op",
            "extra": "99594 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 11976,
            "unit": "ns/op",
            "extra": "99594 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 9849,
            "unit": "B/op",
            "extra": "99594 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 89,
            "unit": "allocs/op",
            "extra": "99594 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID",
            "value": 695963,
            "unit": "ns/op\t   22284 B/op\t     102 allocs/op",
            "extra": "1808 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - ns/op",
            "value": 695963,
            "unit": "ns/op",
            "extra": "1808 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - B/op",
            "value": 22284,
            "unit": "B/op",
            "extra": "1808 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - allocs/op",
            "value": 102,
            "unit": "allocs/op",
            "extra": "1808 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID",
            "value": 58511,
            "unit": "ns/op\t   16755 B/op\t      94 allocs/op",
            "extra": "20475 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - ns/op",
            "value": 58511,
            "unit": "ns/op",
            "extra": "20475 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - B/op",
            "value": 16755,
            "unit": "B/op",
            "extra": "20475 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - allocs/op",
            "value": 94,
            "unit": "allocs/op",
            "extra": "20475 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected",
            "value": 2115,
            "unit": "ns/op\t     400 B/op\t       5 allocs/op",
            "extra": "541286 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - ns/op",
            "value": 2115,
            "unit": "ns/op",
            "extra": "541286 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - B/op",
            "value": 400,
            "unit": "B/op",
            "extra": "541286 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "541286 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect",
            "value": 214433,
            "unit": "ns/op\t     168 B/op\t       3 allocs/op",
            "extra": "6458 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - ns/op",
            "value": 214433,
            "unit": "ns/op",
            "extra": "6458 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - B/op",
            "value": 168,
            "unit": "B/op",
            "extra": "6458 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "6458 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument",
            "value": 1688,
            "unit": "ns/op\t     336 B/op\t       2 allocs/op",
            "extra": "770745 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - ns/op",
            "value": 1688,
            "unit": "ns/op",
            "extra": "770745 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - B/op",
            "value": 336,
            "unit": "B/op",
            "extra": "770745 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "770745 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime",
            "value": 1528,
            "unit": "ns/op\t     336 B/op\t       2 allocs/op",
            "extra": "769454 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - ns/op",
            "value": 1528,
            "unit": "ns/op",
            "extra": "769454 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - B/op",
            "value": 336,
            "unit": "B/op",
            "extra": "769454 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "769454 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Hermes Agent",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "committer": {
            "name": "Hermes Agent",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "id": "804e620a4d8c5e541c50e5c2948a49400fbfa70c",
          "message": "docs: correct overclaimed perf number in formatUUIDv7 doc comment\n\nThe previous wording said 'On a hot path this is ~5x faster' but the\nend-to-end GenerateUID improvement measured in the perf commit was\n~8% (345ns -> 318ns), with the CSPRNG syscall being the dominant cost.\nThe 5x figure would only apply to formatUUIDv7 in isolation, not the\nhot path it sits inside.\n\nReword to distinguish the microbenchmark claim from the end-to-end\nresult, and to acknowledge the CSPRNG syscall as the bottleneck.\n\nNo code change, no behavior change.",
          "timestamp": "2026-06-18T04:50:36Z",
          "url": "https://github.com/inful/mdid/commit/804e620a4d8c5e541c50e5c2948a49400fbfa70c"
        },
        "date": 1788751500686,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkGenerateUID",
            "value": 168.7,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "6850813 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 168.7,
            "unit": "ns/op",
            "extra": "6850813 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "6850813 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "6850813 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 27450,
            "unit": "ns/op\t   39063 B/op\t     170 allocs/op",
            "extra": "43311 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 27450,
            "unit": "ns/op",
            "extra": "43311 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 39063,
            "unit": "B/op",
            "extra": "43311 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 170,
            "unit": "allocs/op",
            "extra": "43311 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 11872,
            "unit": "ns/op\t    9849 B/op\t      89 allocs/op",
            "extra": "100126 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 11872,
            "unit": "ns/op",
            "extra": "100126 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 9849,
            "unit": "B/op",
            "extra": "100126 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 89,
            "unit": "allocs/op",
            "extra": "100126 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID",
            "value": 652881,
            "unit": "ns/op\t   22284 B/op\t     102 allocs/op",
            "extra": "1975 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - ns/op",
            "value": 652881,
            "unit": "ns/op",
            "extra": "1975 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - B/op",
            "value": 22284,
            "unit": "B/op",
            "extra": "1975 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - allocs/op",
            "value": 102,
            "unit": "allocs/op",
            "extra": "1975 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID",
            "value": 55848,
            "unit": "ns/op\t   16755 B/op\t      94 allocs/op",
            "extra": "21540 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - ns/op",
            "value": 55848,
            "unit": "ns/op",
            "extra": "21540 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - B/op",
            "value": 16755,
            "unit": "B/op",
            "extra": "21540 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - allocs/op",
            "value": 94,
            "unit": "allocs/op",
            "extra": "21540 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected",
            "value": 2097,
            "unit": "ns/op\t     400 B/op\t       5 allocs/op",
            "extra": "559442 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - ns/op",
            "value": 2097,
            "unit": "ns/op",
            "extra": "559442 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - B/op",
            "value": 400,
            "unit": "B/op",
            "extra": "559442 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "559442 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect",
            "value": 183697,
            "unit": "ns/op\t     168 B/op\t       3 allocs/op",
            "extra": "6711 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - ns/op",
            "value": 183697,
            "unit": "ns/op",
            "extra": "6711 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - B/op",
            "value": 168,
            "unit": "B/op",
            "extra": "6711 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "6711 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument",
            "value": 1316,
            "unit": "ns/op\t     336 B/op\t       2 allocs/op",
            "extra": "784426 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - ns/op",
            "value": 1316,
            "unit": "ns/op",
            "extra": "784426 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - B/op",
            "value": 336,
            "unit": "B/op",
            "extra": "784426 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "784426 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime",
            "value": 1286,
            "unit": "ns/op\t     336 B/op\t       2 allocs/op",
            "extra": "985566 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - ns/op",
            "value": 1286,
            "unit": "ns/op",
            "extra": "985566 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - B/op",
            "value": 336,
            "unit": "B/op",
            "extra": "985566 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "985566 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Hermes Agent",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "committer": {
            "name": "Hermes Agent",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "id": "804e620a4d8c5e541c50e5c2948a49400fbfa70c",
          "message": "docs: correct overclaimed perf number in formatUUIDv7 doc comment\n\nThe previous wording said 'On a hot path this is ~5x faster' but the\nend-to-end GenerateUID improvement measured in the perf commit was\n~8% (345ns -> 318ns), with the CSPRNG syscall being the dominant cost.\nThe 5x figure would only apply to formatUUIDv7 in isolation, not the\nhot path it sits inside.\n\nReword to distinguish the microbenchmark claim from the end-to-end\nresult, and to acknowledge the CSPRNG syscall as the bottleneck.\n\nNo code change, no behavior change.",
          "timestamp": "2026-06-18T04:50:36Z",
          "url": "https://github.com/inful/mdid/commit/804e620a4d8c5e541c50e5c2948a49400fbfa70c"
        },
        "date": 1789356360069,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkGenerateUID",
            "value": 167.3,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "7128259 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 167.3,
            "unit": "ns/op",
            "extra": "7128259 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "7128259 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "7128259 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 27702,
            "unit": "ns/op\t   39063 B/op\t     170 allocs/op",
            "extra": "43302 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 27702,
            "unit": "ns/op",
            "extra": "43302 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 39063,
            "unit": "B/op",
            "extra": "43302 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 170,
            "unit": "allocs/op",
            "extra": "43302 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 11921,
            "unit": "ns/op\t    9849 B/op\t      89 allocs/op",
            "extra": "100528 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 11921,
            "unit": "ns/op",
            "extra": "100528 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 9849,
            "unit": "B/op",
            "extra": "100528 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 89,
            "unit": "allocs/op",
            "extra": "100528 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID",
            "value": 605700,
            "unit": "ns/op\t   22284 B/op\t     102 allocs/op",
            "extra": "2008 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - ns/op",
            "value": 605700,
            "unit": "ns/op",
            "extra": "2008 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - B/op",
            "value": 22284,
            "unit": "B/op",
            "extra": "2008 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - allocs/op",
            "value": 102,
            "unit": "allocs/op",
            "extra": "2008 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID",
            "value": 56651,
            "unit": "ns/op\t   16755 B/op\t      94 allocs/op",
            "extra": "20880 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - ns/op",
            "value": 56651,
            "unit": "ns/op",
            "extra": "20880 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - B/op",
            "value": 16755,
            "unit": "B/op",
            "extra": "20880 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - allocs/op",
            "value": 94,
            "unit": "allocs/op",
            "extra": "20880 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected",
            "value": 2079,
            "unit": "ns/op\t     400 B/op\t       5 allocs/op",
            "extra": "546216 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - ns/op",
            "value": 2079,
            "unit": "ns/op",
            "extra": "546216 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - B/op",
            "value": 400,
            "unit": "B/op",
            "extra": "546216 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "546216 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect",
            "value": 182134,
            "unit": "ns/op\t     168 B/op\t       3 allocs/op",
            "extra": "6009 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - ns/op",
            "value": 182134,
            "unit": "ns/op",
            "extra": "6009 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - B/op",
            "value": 168,
            "unit": "B/op",
            "extra": "6009 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "6009 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument",
            "value": 1328,
            "unit": "ns/op\t     336 B/op\t       2 allocs/op",
            "extra": "916011 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - ns/op",
            "value": 1328,
            "unit": "ns/op",
            "extra": "916011 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - B/op",
            "value": 336,
            "unit": "B/op",
            "extra": "916011 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "916011 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime",
            "value": 1339,
            "unit": "ns/op\t     336 B/op\t       2 allocs/op",
            "extra": "863444 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - ns/op",
            "value": 1339,
            "unit": "ns/op",
            "extra": "863444 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - B/op",
            "value": 336,
            "unit": "B/op",
            "extra": "863444 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "863444 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Hermes Agent",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "committer": {
            "name": "Hermes Agent",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "id": "804e620a4d8c5e541c50e5c2948a49400fbfa70c",
          "message": "docs: correct overclaimed perf number in formatUUIDv7 doc comment\n\nThe previous wording said 'On a hot path this is ~5x faster' but the\nend-to-end GenerateUID improvement measured in the perf commit was\n~8% (345ns -> 318ns), with the CSPRNG syscall being the dominant cost.\nThe 5x figure would only apply to formatUUIDv7 in isolation, not the\nhot path it sits inside.\n\nReword to distinguish the microbenchmark claim from the end-to-end\nresult, and to acknowledge the CSPRNG syscall as the bottleneck.\n\nNo code change, no behavior change.",
          "timestamp": "2026-06-18T04:50:36Z",
          "url": "https://github.com/inful/mdid/commit/804e620a4d8c5e541c50e5c2948a49400fbfa70c"
        },
        "date": 1789961207664,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkGenerateUID",
            "value": 136.6,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "9075458 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 136.6,
            "unit": "ns/op",
            "extra": "9075458 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "9075458 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "9075458 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 21660,
            "unit": "ns/op\t   39063 B/op\t     170 allocs/op",
            "extra": "55460 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 21660,
            "unit": "ns/op",
            "extra": "55460 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 39063,
            "unit": "B/op",
            "extra": "55460 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 170,
            "unit": "allocs/op",
            "extra": "55460 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 9128,
            "unit": "ns/op\t    9849 B/op\t      89 allocs/op",
            "extra": "129956 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 9128,
            "unit": "ns/op",
            "extra": "129956 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 9849,
            "unit": "B/op",
            "extra": "129956 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 89,
            "unit": "allocs/op",
            "extra": "129956 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID",
            "value": 2016686,
            "unit": "ns/op\t   22284 B/op\t     102 allocs/op",
            "extra": "1916 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - ns/op",
            "value": 2016686,
            "unit": "ns/op",
            "extra": "1916 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - B/op",
            "value": 22284,
            "unit": "B/op",
            "extra": "1916 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - allocs/op",
            "value": 102,
            "unit": "allocs/op",
            "extra": "1916 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID",
            "value": 25476,
            "unit": "ns/op\t   16755 B/op\t      94 allocs/op",
            "extra": "47239 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - ns/op",
            "value": 25476,
            "unit": "ns/op",
            "extra": "47239 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - B/op",
            "value": 16755,
            "unit": "B/op",
            "extra": "47239 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - allocs/op",
            "value": 94,
            "unit": "allocs/op",
            "extra": "47239 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected",
            "value": 835.6,
            "unit": "ns/op\t     400 B/op\t       5 allocs/op",
            "extra": "1434296 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - ns/op",
            "value": 835.6,
            "unit": "ns/op",
            "extra": "1434296 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - B/op",
            "value": 400,
            "unit": "B/op",
            "extra": "1434296 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "1434296 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect",
            "value": 206153,
            "unit": "ns/op\t     168 B/op\t       3 allocs/op",
            "extra": "6618 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - ns/op",
            "value": 206153,
            "unit": "ns/op",
            "extra": "6618 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - B/op",
            "value": 168,
            "unit": "B/op",
            "extra": "6618 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "6618 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument",
            "value": 909.6,
            "unit": "ns/op\t     336 B/op\t       2 allocs/op",
            "extra": "1310060 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - ns/op",
            "value": 909.6,
            "unit": "ns/op",
            "extra": "1310060 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - B/op",
            "value": 336,
            "unit": "B/op",
            "extra": "1310060 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "1310060 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime",
            "value": 846.8,
            "unit": "ns/op\t     336 B/op\t       2 allocs/op",
            "extra": "1397469 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - ns/op",
            "value": 846.8,
            "unit": "ns/op",
            "extra": "1397469 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - B/op",
            "value": 336,
            "unit": "B/op",
            "extra": "1397469 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "1397469 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Hermes Agent",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "committer": {
            "name": "Hermes Agent",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "id": "804e620a4d8c5e541c50e5c2948a49400fbfa70c",
          "message": "docs: correct overclaimed perf number in formatUUIDv7 doc comment\n\nThe previous wording said 'On a hot path this is ~5x faster' but the\nend-to-end GenerateUID improvement measured in the perf commit was\n~8% (345ns -> 318ns), with the CSPRNG syscall being the dominant cost.\nThe 5x figure would only apply to formatUUIDv7 in isolation, not the\nhot path it sits inside.\n\nReword to distinguish the microbenchmark claim from the end-to-end\nresult, and to acknowledge the CSPRNG syscall as the bottleneck.\n\nNo code change, no behavior change.",
          "timestamp": "2026-06-18T04:50:36Z",
          "url": "https://github.com/inful/mdid/commit/804e620a4d8c5e541c50e5c2948a49400fbfa70c"
        },
        "date": 1790566154114,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkGenerateUID",
            "value": 142.4,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "8812282 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 142.4,
            "unit": "ns/op",
            "extra": "8812282 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "8812282 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "8812282 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 14316,
            "unit": "ns/op\t   39063 B/op\t     170 allocs/op",
            "extra": "84612 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 14316,
            "unit": "ns/op",
            "extra": "84612 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 39063,
            "unit": "B/op",
            "extra": "84612 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 170,
            "unit": "allocs/op",
            "extra": "84612 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 6439,
            "unit": "ns/op\t    9849 B/op\t      89 allocs/op",
            "extra": "194662 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 6439,
            "unit": "ns/op",
            "extra": "194662 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 9849,
            "unit": "B/op",
            "extra": "194662 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 89,
            "unit": "allocs/op",
            "extra": "194662 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID",
            "value": 22195309,
            "unit": "ns/op\t   22292 B/op\t     102 allocs/op",
            "extra": "52 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - ns/op",
            "value": 22195309,
            "unit": "ns/op",
            "extra": "52 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - B/op",
            "value": 22292,
            "unit": "B/op",
            "extra": "52 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - allocs/op",
            "value": 102,
            "unit": "allocs/op",
            "extra": "52 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID",
            "value": 20877,
            "unit": "ns/op\t   16755 B/op\t      94 allocs/op",
            "extra": "57154 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - ns/op",
            "value": 20877,
            "unit": "ns/op",
            "extra": "57154 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - B/op",
            "value": 16755,
            "unit": "B/op",
            "extra": "57154 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - allocs/op",
            "value": 94,
            "unit": "allocs/op",
            "extra": "57154 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected",
            "value": 1528,
            "unit": "ns/op\t     400 B/op\t       5 allocs/op",
            "extra": "761629 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - ns/op",
            "value": 1528,
            "unit": "ns/op",
            "extra": "761629 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - B/op",
            "value": 400,
            "unit": "B/op",
            "extra": "761629 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "761629 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect",
            "value": 273994,
            "unit": "ns/op\t     168 B/op\t       3 allocs/op",
            "extra": "5442 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - ns/op",
            "value": 273994,
            "unit": "ns/op",
            "extra": "5442 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - B/op",
            "value": 168,
            "unit": "B/op",
            "extra": "5442 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "5442 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument",
            "value": 608.6,
            "unit": "ns/op\t     336 B/op\t       2 allocs/op",
            "extra": "1977918 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - ns/op",
            "value": 608.6,
            "unit": "ns/op",
            "extra": "1977918 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - B/op",
            "value": 336,
            "unit": "B/op",
            "extra": "1977918 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "1977918 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime",
            "value": 587.7,
            "unit": "ns/op\t     336 B/op\t       2 allocs/op",
            "extra": "2056291 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - ns/op",
            "value": 587.7,
            "unit": "ns/op",
            "extra": "2056291 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - B/op",
            "value": 336,
            "unit": "B/op",
            "extra": "2056291 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "2056291 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Hermes Agent",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "committer": {
            "name": "Hermes Agent",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "id": "804e620a4d8c5e541c50e5c2948a49400fbfa70c",
          "message": "docs: correct overclaimed perf number in formatUUIDv7 doc comment\n\nThe previous wording said 'On a hot path this is ~5x faster' but the\nend-to-end GenerateUID improvement measured in the perf commit was\n~8% (345ns -> 318ns), with the CSPRNG syscall being the dominant cost.\nThe 5x figure would only apply to formatUUIDv7 in isolation, not the\nhot path it sits inside.\n\nReword to distinguish the microbenchmark claim from the end-to-end\nresult, and to acknowledge the CSPRNG syscall as the bottleneck.\n\nNo code change, no behavior change.",
          "timestamp": "2026-06-18T04:50:36Z",
          "url": "https://github.com/inful/mdid/commit/804e620a4d8c5e541c50e5c2948a49400fbfa70c"
        },
        "date": 1791171059436,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkGenerateUID",
            "value": 114.4,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "10123870 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 114.4,
            "unit": "ns/op",
            "extra": "10123870 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "10123870 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "10123870 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 19621,
            "unit": "ns/op\t   39063 B/op\t     170 allocs/op",
            "extra": "60840 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 19621,
            "unit": "ns/op",
            "extra": "60840 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 39063,
            "unit": "B/op",
            "extra": "60840 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 170,
            "unit": "allocs/op",
            "extra": "60840 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 7708,
            "unit": "ns/op\t    9849 B/op\t      89 allocs/op",
            "extra": "154762 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 7708,
            "unit": "ns/op",
            "extra": "154762 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 9849,
            "unit": "B/op",
            "extra": "154762 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 89,
            "unit": "allocs/op",
            "extra": "154762 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID",
            "value": 32491382,
            "unit": "ns/op\t   22289 B/op\t     102 allocs/op",
            "extra": "67 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - ns/op",
            "value": 32491382,
            "unit": "ns/op",
            "extra": "67 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - B/op",
            "value": 22289,
            "unit": "B/op",
            "extra": "67 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - allocs/op",
            "value": 102,
            "unit": "allocs/op",
            "extra": "67 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID",
            "value": 24714,
            "unit": "ns/op\t   16755 B/op\t      94 allocs/op",
            "extra": "47822 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - ns/op",
            "value": 24714,
            "unit": "ns/op",
            "extra": "47822 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - B/op",
            "value": 16755,
            "unit": "B/op",
            "extra": "47822 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - allocs/op",
            "value": 94,
            "unit": "allocs/op",
            "extra": "47822 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected",
            "value": 713.9,
            "unit": "ns/op\t     400 B/op\t       5 allocs/op",
            "extra": "1640244 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - ns/op",
            "value": 713.9,
            "unit": "ns/op",
            "extra": "1640244 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - B/op",
            "value": 400,
            "unit": "B/op",
            "extra": "1640244 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "1640244 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect",
            "value": 512383,
            "unit": "ns/op\t     168 B/op\t       3 allocs/op",
            "extra": "1966 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - ns/op",
            "value": 512383,
            "unit": "ns/op",
            "extra": "1966 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - B/op",
            "value": 168,
            "unit": "B/op",
            "extra": "1966 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "1966 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument",
            "value": 1524,
            "unit": "ns/op\t     336 B/op\t       2 allocs/op",
            "extra": "732436 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - ns/op",
            "value": 1524,
            "unit": "ns/op",
            "extra": "732436 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - B/op",
            "value": 336,
            "unit": "B/op",
            "extra": "732436 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "732436 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime",
            "value": 1446,
            "unit": "ns/op\t     336 B/op\t       2 allocs/op",
            "extra": "906996 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - ns/op",
            "value": 1446,
            "unit": "ns/op",
            "extra": "906996 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - B/op",
            "value": 336,
            "unit": "B/op",
            "extra": "906996 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "906996 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Hermes Agent",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "committer": {
            "name": "Hermes Agent",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "id": "804e620a4d8c5e541c50e5c2948a49400fbfa70c",
          "message": "docs: correct overclaimed perf number in formatUUIDv7 doc comment\n\nThe previous wording said 'On a hot path this is ~5x faster' but the\nend-to-end GenerateUID improvement measured in the perf commit was\n~8% (345ns -> 318ns), with the CSPRNG syscall being the dominant cost.\nThe 5x figure would only apply to formatUUIDv7 in isolation, not the\nhot path it sits inside.\n\nReword to distinguish the microbenchmark claim from the end-to-end\nresult, and to acknowledge the CSPRNG syscall as the bottleneck.\n\nNo code change, no behavior change.",
          "timestamp": "2026-06-18T04:50:36Z",
          "url": "https://github.com/inful/mdid/commit/804e620a4d8c5e541c50e5c2948a49400fbfa70c"
        },
        "date": 1791776244065,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkGenerateUID",
            "value": 138.8,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "8336613 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 138.8,
            "unit": "ns/op",
            "extra": "8336613 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "8336613 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "8336613 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 19119,
            "unit": "ns/op\t   39063 B/op\t     170 allocs/op",
            "extra": "62430 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 19119,
            "unit": "ns/op",
            "extra": "62430 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 39063,
            "unit": "B/op",
            "extra": "62430 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 170,
            "unit": "allocs/op",
            "extra": "62430 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 8310,
            "unit": "ns/op\t    9849 B/op\t      89 allocs/op",
            "extra": "142240 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 8310,
            "unit": "ns/op",
            "extra": "142240 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 9849,
            "unit": "B/op",
            "extra": "142240 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 89,
            "unit": "allocs/op",
            "extra": "142240 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID",
            "value": 697438,
            "unit": "ns/op\t   22284 B/op\t     102 allocs/op",
            "extra": "1557 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - ns/op",
            "value": 697438,
            "unit": "ns/op",
            "extra": "1557 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - B/op",
            "value": 22284,
            "unit": "B/op",
            "extra": "1557 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - allocs/op",
            "value": 102,
            "unit": "allocs/op",
            "extra": "1557 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID",
            "value": 42274,
            "unit": "ns/op\t   16755 B/op\t      94 allocs/op",
            "extra": "28154 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - ns/op",
            "value": 42274,
            "unit": "ns/op",
            "extra": "28154 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - B/op",
            "value": 16755,
            "unit": "B/op",
            "extra": "28154 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - allocs/op",
            "value": 94,
            "unit": "allocs/op",
            "extra": "28154 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected",
            "value": 1798,
            "unit": "ns/op\t     400 B/op\t       5 allocs/op",
            "extra": "583221 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - ns/op",
            "value": 1798,
            "unit": "ns/op",
            "extra": "583221 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - B/op",
            "value": 400,
            "unit": "B/op",
            "extra": "583221 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "583221 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect",
            "value": 445977,
            "unit": "ns/op\t     168 B/op\t       3 allocs/op",
            "extra": "5469 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - ns/op",
            "value": 445977,
            "unit": "ns/op",
            "extra": "5469 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - B/op",
            "value": 168,
            "unit": "B/op",
            "extra": "5469 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "5469 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument",
            "value": 666.4,
            "unit": "ns/op\t     336 B/op\t       2 allocs/op",
            "extra": "1805821 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - ns/op",
            "value": 666.4,
            "unit": "ns/op",
            "extra": "1805821 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - B/op",
            "value": 336,
            "unit": "B/op",
            "extra": "1805821 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "1805821 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime",
            "value": 637.8,
            "unit": "ns/op\t     336 B/op\t       2 allocs/op",
            "extra": "1874887 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - ns/op",
            "value": 637.8,
            "unit": "ns/op",
            "extra": "1874887 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - B/op",
            "value": 336,
            "unit": "B/op",
            "extra": "1874887 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "1874887 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Hermes Agent",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "committer": {
            "name": "Hermes Agent",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "id": "804e620a4d8c5e541c50e5c2948a49400fbfa70c",
          "message": "docs: correct overclaimed perf number in formatUUIDv7 doc comment\n\nThe previous wording said 'On a hot path this is ~5x faster' but the\nend-to-end GenerateUID improvement measured in the perf commit was\n~8% (345ns -> 318ns), with the CSPRNG syscall being the dominant cost.\nThe 5x figure would only apply to formatUUIDv7 in isolation, not the\nhot path it sits inside.\n\nReword to distinguish the microbenchmark claim from the end-to-end\nresult, and to acknowledge the CSPRNG syscall as the bottleneck.\n\nNo code change, no behavior change.",
          "timestamp": "2026-06-18T04:50:36Z",
          "url": "https://github.com/inful/mdid/commit/804e620a4d8c5e541c50e5c2948a49400fbfa70c"
        },
        "date": 1792380307480,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkGenerateUID",
            "value": 200.6,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "5080234 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 200.6,
            "unit": "ns/op",
            "extra": "5080234 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "5080234 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "5080234 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 28182,
            "unit": "ns/op\t   39063 B/op\t     170 allocs/op",
            "extra": "42230 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 28182,
            "unit": "ns/op",
            "extra": "42230 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 39063,
            "unit": "B/op",
            "extra": "42230 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 170,
            "unit": "allocs/op",
            "extra": "42230 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 13118,
            "unit": "ns/op\t    9849 B/op\t      89 allocs/op",
            "extra": "100780 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 13118,
            "unit": "ns/op",
            "extra": "100780 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 9849,
            "unit": "B/op",
            "extra": "100780 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 89,
            "unit": "allocs/op",
            "extra": "100780 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID",
            "value": 579734,
            "unit": "ns/op\t   22284 B/op\t     102 allocs/op",
            "extra": "2025 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - ns/op",
            "value": 579734,
            "unit": "ns/op",
            "extra": "2025 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - B/op",
            "value": 22284,
            "unit": "B/op",
            "extra": "2025 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - allocs/op",
            "value": 102,
            "unit": "allocs/op",
            "extra": "2025 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID",
            "value": 64092,
            "unit": "ns/op\t   16755 B/op\t      94 allocs/op",
            "extra": "18415 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - ns/op",
            "value": 64092,
            "unit": "ns/op",
            "extra": "18415 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - B/op",
            "value": 16755,
            "unit": "B/op",
            "extra": "18415 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - allocs/op",
            "value": 94,
            "unit": "allocs/op",
            "extra": "18415 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected",
            "value": 2109,
            "unit": "ns/op\t     400 B/op\t       5 allocs/op",
            "extra": "543500 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - ns/op",
            "value": 2109,
            "unit": "ns/op",
            "extra": "543500 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - B/op",
            "value": 400,
            "unit": "B/op",
            "extra": "543500 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "543500 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect",
            "value": 208705,
            "unit": "ns/op\t     168 B/op\t       3 allocs/op",
            "extra": "6441 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - ns/op",
            "value": 208705,
            "unit": "ns/op",
            "extra": "6441 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - B/op",
            "value": 168,
            "unit": "B/op",
            "extra": "6441 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "6441 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument",
            "value": 1615,
            "unit": "ns/op\t     336 B/op\t       2 allocs/op",
            "extra": "871911 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - ns/op",
            "value": 1615,
            "unit": "ns/op",
            "extra": "871911 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - B/op",
            "value": 336,
            "unit": "B/op",
            "extra": "871911 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "871911 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime",
            "value": 1537,
            "unit": "ns/op\t     336 B/op\t       2 allocs/op",
            "extra": "783250 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - ns/op",
            "value": 1537,
            "unit": "ns/op",
            "extra": "783250 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - B/op",
            "value": 336,
            "unit": "B/op",
            "extra": "783250 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "783250 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "inful@users.noreply.github.com",
            "name": "Jone Marius Vignes",
            "username": "inful"
          },
          "committer": {
            "email": "inful@users.noreply.github.com",
            "name": "Jone Marius Vignes",
            "username": "inful"
          },
          "distinct": true,
          "id": "ffddba4e121d8a3d4a2e4e101aab262a556990dd",
          "message": "chore(deps): bump mdfm to v0.3.1, which undoes a half-finished write\n\nv0.3.0 rewrites a file in place, which keeps its extended attributes,\nhard links and inode identity but makes a write that stops partway\nleave the new prefix in front of the old tail. v0.3.1 puts the original\nbytes back when that happens, using the copy UpdateFile already had in\nhand, so the last path that could mix old and new content in one file is\nclosed.\n\nThe README said a failed write leaves the file at its original length.\nThat was never right for a write that fails partway, and now the file is\nrestored instead, so the sentence says what happens: the bytes go back,\nand only mdid being killed mid-write can still leave a partial file.",
          "timestamp": "2026-10-22T22:58:36+02:00",
          "tree_id": "fca3e3bf3e394b21342040ac4f438d1efa3c3ba5",
          "url": "https://github.com/inful/mdid/commit/ffddba4e121d8a3d4a2e4e101aab262a556990dd"
        },
        "date": 1792702823064,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkGenerateUID",
            "value": 167.6,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "7069724 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 167.6,
            "unit": "ns/op",
            "extra": "7069724 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "7069724 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "7069724 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 27943,
            "unit": "ns/op\t   39079 B/op\t     170 allocs/op",
            "extra": "42444 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 27943,
            "unit": "ns/op",
            "extra": "42444 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 39079,
            "unit": "B/op",
            "extra": "42444 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 170,
            "unit": "allocs/op",
            "extra": "42444 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 12535,
            "unit": "ns/op\t   10057 B/op\t      93 allocs/op",
            "extra": "96850 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 12535,
            "unit": "ns/op",
            "extra": "96850 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 10057,
            "unit": "B/op",
            "extra": "96850 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 93,
            "unit": "allocs/op",
            "extra": "96850 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID",
            "value": 350380,
            "unit": "ns/op\t   21460 B/op\t      92 allocs/op",
            "extra": "2858 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - ns/op",
            "value": 350380,
            "unit": "ns/op",
            "extra": "2858 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - B/op",
            "value": 21460,
            "unit": "B/op",
            "extra": "2858 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - allocs/op",
            "value": 92,
            "unit": "allocs/op",
            "extra": "2858 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID",
            "value": 58870,
            "unit": "ns/op\t   16723 B/op\t      96 allocs/op",
            "extra": "19990 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - ns/op",
            "value": 58870,
            "unit": "ns/op",
            "extra": "19990 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - B/op",
            "value": 16723,
            "unit": "B/op",
            "extra": "19990 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - allocs/op",
            "value": 96,
            "unit": "allocs/op",
            "extra": "19990 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected",
            "value": 2065,
            "unit": "ns/op\t     400 B/op\t       5 allocs/op",
            "extra": "541268 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - ns/op",
            "value": 2065,
            "unit": "ns/op",
            "extra": "541268 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - B/op",
            "value": 400,
            "unit": "B/op",
            "extra": "541268 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "541268 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect",
            "value": 193924,
            "unit": "ns/op\t     168 B/op\t       3 allocs/op",
            "extra": "6918 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - ns/op",
            "value": 193924,
            "unit": "ns/op",
            "extra": "6918 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - B/op",
            "value": 168,
            "unit": "B/op",
            "extra": "6918 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "6918 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument",
            "value": 14598,
            "unit": "ns/op\t   12716 B/op\t      54 allocs/op",
            "extra": "85813 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - ns/op",
            "value": 14598,
            "unit": "ns/op",
            "extra": "85813 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - B/op",
            "value": 12716,
            "unit": "B/op",
            "extra": "85813 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - allocs/op",
            "value": 54,
            "unit": "allocs/op",
            "extra": "85813 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime",
            "value": 14528,
            "unit": "ns/op\t   12716 B/op\t      54 allocs/op",
            "extra": "84937 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - ns/op",
            "value": 14528,
            "unit": "ns/op",
            "extra": "84937 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - B/op",
            "value": 12716,
            "unit": "B/op",
            "extra": "84937 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - allocs/op",
            "value": 54,
            "unit": "allocs/op",
            "extra": "84937 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jone Marius Vignes",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "committer": {
            "name": "Jone Marius Vignes",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "id": "ffddba4e121d8a3d4a2e4e101aab262a556990dd",
          "message": "chore(deps): bump mdfm to v0.3.1, which undoes a half-finished write\n\nv0.3.0 rewrites a file in place, which keeps its extended attributes,\nhard links and inode identity but makes a write that stops partway\nleave the new prefix in front of the old tail. v0.3.1 puts the original\nbytes back when that happens, using the copy UpdateFile already had in\nhand, so the last path that could mix old and new content in one file is\nclosed.\n\nThe README said a failed write leaves the file at its original length.\nThat was never right for a write that fails partway, and now the file is\nrestored instead, so the sentence says what happens: the bytes go back,\nand only mdid being killed mid-write can still leave a partial file.",
          "timestamp": "2026-10-22T20:58:36Z",
          "url": "https://github.com/inful/mdid/commit/ffddba4e121d8a3d4a2e4e101aab262a556990dd"
        },
        "date": 1792985118728,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkGenerateUID",
            "value": 194.3,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "6640987 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 194.3,
            "unit": "ns/op",
            "extra": "6640987 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "6640987 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "6640987 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 36847,
            "unit": "ns/op\t   39079 B/op\t     170 allocs/op",
            "extra": "31440 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 36847,
            "unit": "ns/op",
            "extra": "31440 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 39079,
            "unit": "B/op",
            "extra": "31440 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 170,
            "unit": "allocs/op",
            "extra": "31440 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 13638,
            "unit": "ns/op\t   10057 B/op\t      93 allocs/op",
            "extra": "86958 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 13638,
            "unit": "ns/op",
            "extra": "86958 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 10057,
            "unit": "B/op",
            "extra": "86958 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 93,
            "unit": "allocs/op",
            "extra": "86958 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID",
            "value": 409998,
            "unit": "ns/op\t   21460 B/op\t      92 allocs/op",
            "extra": "2671 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - ns/op",
            "value": 409998,
            "unit": "ns/op",
            "extra": "2671 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - B/op",
            "value": 21460,
            "unit": "B/op",
            "extra": "2671 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - allocs/op",
            "value": 92,
            "unit": "allocs/op",
            "extra": "2671 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID",
            "value": 62682,
            "unit": "ns/op\t   16723 B/op\t      96 allocs/op",
            "extra": "18919 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - ns/op",
            "value": 62682,
            "unit": "ns/op",
            "extra": "18919 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - B/op",
            "value": 16723,
            "unit": "B/op",
            "extra": "18919 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - allocs/op",
            "value": 96,
            "unit": "allocs/op",
            "extra": "18919 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected",
            "value": 2107,
            "unit": "ns/op\t     400 B/op\t       5 allocs/op",
            "extra": "549136 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - ns/op",
            "value": 2107,
            "unit": "ns/op",
            "extra": "549136 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - B/op",
            "value": 400,
            "unit": "B/op",
            "extra": "549136 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "549136 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect",
            "value": 204390,
            "unit": "ns/op\t     168 B/op\t       3 allocs/op",
            "extra": "5632 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - ns/op",
            "value": 204390,
            "unit": "ns/op",
            "extra": "5632 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - B/op",
            "value": 168,
            "unit": "B/op",
            "extra": "5632 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "5632 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument",
            "value": 15616,
            "unit": "ns/op\t   12716 B/op\t      54 allocs/op",
            "extra": "70977 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - ns/op",
            "value": 15616,
            "unit": "ns/op",
            "extra": "70977 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - B/op",
            "value": 12716,
            "unit": "B/op",
            "extra": "70977 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - allocs/op",
            "value": 54,
            "unit": "allocs/op",
            "extra": "70977 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime",
            "value": 15602,
            "unit": "ns/op\t   12716 B/op\t      54 allocs/op",
            "extra": "76222 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - ns/op",
            "value": 15602,
            "unit": "ns/op",
            "extra": "76222 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - B/op",
            "value": 12716,
            "unit": "B/op",
            "extra": "76222 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - allocs/op",
            "value": 54,
            "unit": "allocs/op",
            "extra": "76222 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jone Marius Vignes",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "committer": {
            "name": "Jone Marius Vignes",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "id": "ffddba4e121d8a3d4a2e4e101aab262a556990dd",
          "message": "chore(deps): bump mdfm to v0.3.1, which undoes a half-finished write\n\nv0.3.0 rewrites a file in place, which keeps its extended attributes,\nhard links and inode identity but makes a write that stops partway\nleave the new prefix in front of the old tail. v0.3.1 puts the original\nbytes back when that happens, using the copy UpdateFile already had in\nhand, so the last path that could mix old and new content in one file is\nclosed.\n\nThe README said a failed write leaves the file at its original length.\nThat was never right for a write that fails partway, and now the file is\nrestored instead, so the sentence says what happens: the bytes go back,\nand only mdid being killed mid-write can still leave a partial file.",
          "timestamp": "2026-10-22T20:58:36Z",
          "url": "https://github.com/inful/mdid/commit/ffddba4e121d8a3d4a2e4e101aab262a556990dd"
        },
        "date": 1793589367229,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkGenerateUID",
            "value": 138.7,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "8571240 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 138.7,
            "unit": "ns/op",
            "extra": "8571240 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "8571240 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "8571240 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 15547,
            "unit": "ns/op\t   39079 B/op\t     170 allocs/op",
            "extra": "79790 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 15547,
            "unit": "ns/op",
            "extra": "79790 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 39079,
            "unit": "B/op",
            "extra": "79790 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 170,
            "unit": "allocs/op",
            "extra": "79790 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 6789,
            "unit": "ns/op\t   10057 B/op\t      93 allocs/op",
            "extra": "179853 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 6789,
            "unit": "ns/op",
            "extra": "179853 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 10057,
            "unit": "B/op",
            "extra": "179853 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 93,
            "unit": "allocs/op",
            "extra": "179853 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID",
            "value": 481934,
            "unit": "ns/op\t   21460 B/op\t      92 allocs/op",
            "extra": "2241 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - ns/op",
            "value": 481934,
            "unit": "ns/op",
            "extra": "2241 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - B/op",
            "value": 21460,
            "unit": "B/op",
            "extra": "2241 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - allocs/op",
            "value": 92,
            "unit": "allocs/op",
            "extra": "2241 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID",
            "value": 22113,
            "unit": "ns/op\t   16723 B/op\t      96 allocs/op",
            "extra": "57780 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - ns/op",
            "value": 22113,
            "unit": "ns/op",
            "extra": "57780 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - B/op",
            "value": 16723,
            "unit": "B/op",
            "extra": "57780 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - allocs/op",
            "value": 96,
            "unit": "allocs/op",
            "extra": "57780 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected",
            "value": 1425,
            "unit": "ns/op\t     400 B/op\t       5 allocs/op",
            "extra": "808460 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - ns/op",
            "value": 1425,
            "unit": "ns/op",
            "extra": "808460 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - B/op",
            "value": 400,
            "unit": "B/op",
            "extra": "808460 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "808460 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect",
            "value": 248101,
            "unit": "ns/op\t     168 B/op\t       3 allocs/op",
            "extra": "5140 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - ns/op",
            "value": 248101,
            "unit": "ns/op",
            "extra": "5140 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - B/op",
            "value": 168,
            "unit": "B/op",
            "extra": "5140 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "5140 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument",
            "value": 6088,
            "unit": "ns/op\t   12716 B/op\t      54 allocs/op",
            "extra": "201074 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - ns/op",
            "value": 6088,
            "unit": "ns/op",
            "extra": "201074 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - B/op",
            "value": 12716,
            "unit": "B/op",
            "extra": "201074 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - allocs/op",
            "value": 54,
            "unit": "allocs/op",
            "extra": "201074 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime",
            "value": 6168,
            "unit": "ns/op\t   12716 B/op\t      54 allocs/op",
            "extra": "201325 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - ns/op",
            "value": 6168,
            "unit": "ns/op",
            "extra": "201325 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - B/op",
            "value": 12716,
            "unit": "B/op",
            "extra": "201325 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - allocs/op",
            "value": 54,
            "unit": "allocs/op",
            "extra": "201325 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jone Marius Vignes",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "committer": {
            "name": "Jone Marius Vignes",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "id": "ffddba4e121d8a3d4a2e4e101aab262a556990dd",
          "message": "chore(deps): bump mdfm to v0.3.1, which undoes a half-finished write\n\nv0.3.0 rewrites a file in place, which keeps its extended attributes,\nhard links and inode identity but makes a write that stops partway\nleave the new prefix in front of the old tail. v0.3.1 puts the original\nbytes back when that happens, using the copy UpdateFile already had in\nhand, so the last path that could mix old and new content in one file is\nclosed.\n\nThe README said a failed write leaves the file at its original length.\nThat was never right for a write that fails partway, and now the file is\nrestored instead, so the sentence says what happens: the bytes go back,\nand only mdid being killed mid-write can still leave a partial file.",
          "timestamp": "2026-10-22T20:58:36Z",
          "url": "https://github.com/inful/mdid/commit/ffddba4e121d8a3d4a2e4e101aab262a556990dd"
        },
        "date": 1794194156558,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkGenerateUID",
            "value": 147,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "7994378 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 147,
            "unit": "ns/op",
            "extra": "7994378 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "7994378 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "7994378 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 15753,
            "unit": "ns/op\t   39079 B/op\t     170 allocs/op",
            "extra": "78534 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 15753,
            "unit": "ns/op",
            "extra": "78534 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 39079,
            "unit": "B/op",
            "extra": "78534 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 170,
            "unit": "allocs/op",
            "extra": "78534 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 7142,
            "unit": "ns/op\t   10057 B/op\t      93 allocs/op",
            "extra": "169417 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 7142,
            "unit": "ns/op",
            "extra": "169417 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 10057,
            "unit": "B/op",
            "extra": "169417 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 93,
            "unit": "allocs/op",
            "extra": "169417 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID",
            "value": 388345,
            "unit": "ns/op\t   21460 B/op\t      92 allocs/op",
            "extra": "2962 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - ns/op",
            "value": 388345,
            "unit": "ns/op",
            "extra": "2962 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - B/op",
            "value": 21460,
            "unit": "B/op",
            "extra": "2962 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - allocs/op",
            "value": 92,
            "unit": "allocs/op",
            "extra": "2962 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID",
            "value": 24746,
            "unit": "ns/op\t   16723 B/op\t      96 allocs/op",
            "extra": "48123 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - ns/op",
            "value": 24746,
            "unit": "ns/op",
            "extra": "48123 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - B/op",
            "value": 16723,
            "unit": "B/op",
            "extra": "48123 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - allocs/op",
            "value": 96,
            "unit": "allocs/op",
            "extra": "48123 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected",
            "value": 1526,
            "unit": "ns/op\t     400 B/op\t       5 allocs/op",
            "extra": "767536 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - ns/op",
            "value": 1526,
            "unit": "ns/op",
            "extra": "767536 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - B/op",
            "value": 400,
            "unit": "B/op",
            "extra": "767536 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "767536 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect",
            "value": 241352,
            "unit": "ns/op\t     168 B/op\t       3 allocs/op",
            "extra": "5504 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - ns/op",
            "value": 241352,
            "unit": "ns/op",
            "extra": "5504 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - B/op",
            "value": 168,
            "unit": "B/op",
            "extra": "5504 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "5504 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument",
            "value": 6581,
            "unit": "ns/op\t   12716 B/op\t      54 allocs/op",
            "extra": "167619 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - ns/op",
            "value": 6581,
            "unit": "ns/op",
            "extra": "167619 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - B/op",
            "value": 12716,
            "unit": "B/op",
            "extra": "167619 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - allocs/op",
            "value": 54,
            "unit": "allocs/op",
            "extra": "167619 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime",
            "value": 6399,
            "unit": "ns/op\t   12716 B/op\t      54 allocs/op",
            "extra": "181804 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - ns/op",
            "value": 6399,
            "unit": "ns/op",
            "extra": "181804 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - B/op",
            "value": 12716,
            "unit": "B/op",
            "extra": "181804 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - allocs/op",
            "value": 54,
            "unit": "allocs/op",
            "extra": "181804 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jone Marius Vignes",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "committer": {
            "name": "Jone Marius Vignes",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "id": "ffddba4e121d8a3d4a2e4e101aab262a556990dd",
          "message": "chore(deps): bump mdfm to v0.3.1, which undoes a half-finished write\n\nv0.3.0 rewrites a file in place, which keeps its extended attributes,\nhard links and inode identity but makes a write that stops partway\nleave the new prefix in front of the old tail. v0.3.1 puts the original\nbytes back when that happens, using the copy UpdateFile already had in\nhand, so the last path that could mix old and new content in one file is\nclosed.\n\nThe README said a failed write leaves the file at its original length.\nThat was never right for a write that fails partway, and now the file is\nrestored instead, so the sentence says what happens: the bytes go back,\nand only mdid being killed mid-write can still leave a partial file.",
          "timestamp": "2026-10-22T20:58:36Z",
          "url": "https://github.com/inful/mdid/commit/ffddba4e121d8a3d4a2e4e101aab262a556990dd"
        },
        "date": 1794798964604,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkGenerateUID",
            "value": 138.2,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "8543216 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 138.2,
            "unit": "ns/op",
            "extra": "8543216 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "8543216 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "8543216 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 14522,
            "unit": "ns/op\t   39079 B/op\t     170 allocs/op",
            "extra": "82224 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 14522,
            "unit": "ns/op",
            "extra": "82224 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 39079,
            "unit": "B/op",
            "extra": "82224 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 170,
            "unit": "allocs/op",
            "extra": "82224 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 6855,
            "unit": "ns/op\t   10057 B/op\t      93 allocs/op",
            "extra": "165374 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 6855,
            "unit": "ns/op",
            "extra": "165374 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 10057,
            "unit": "B/op",
            "extra": "165374 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 93,
            "unit": "allocs/op",
            "extra": "165374 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID",
            "value": 346697,
            "unit": "ns/op\t   21460 B/op\t      92 allocs/op",
            "extra": "3153 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - ns/op",
            "value": 346697,
            "unit": "ns/op",
            "extra": "3153 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - B/op",
            "value": 21460,
            "unit": "B/op",
            "extra": "3153 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - allocs/op",
            "value": 92,
            "unit": "allocs/op",
            "extra": "3153 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID",
            "value": 23814,
            "unit": "ns/op\t   16723 B/op\t      96 allocs/op",
            "extra": "49722 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - ns/op",
            "value": 23814,
            "unit": "ns/op",
            "extra": "49722 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - B/op",
            "value": 16723,
            "unit": "B/op",
            "extra": "49722 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - allocs/op",
            "value": 96,
            "unit": "allocs/op",
            "extra": "49722 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected",
            "value": 1476,
            "unit": "ns/op\t     400 B/op\t       5 allocs/op",
            "extra": "779121 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - ns/op",
            "value": 1476,
            "unit": "ns/op",
            "extra": "779121 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - B/op",
            "value": 400,
            "unit": "B/op",
            "extra": "779121 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "779121 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect",
            "value": 231954,
            "unit": "ns/op\t     168 B/op\t       3 allocs/op",
            "extra": "5142 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - ns/op",
            "value": 231954,
            "unit": "ns/op",
            "extra": "5142 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - B/op",
            "value": 168,
            "unit": "B/op",
            "extra": "5142 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "5142 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument",
            "value": 6460,
            "unit": "ns/op\t   12716 B/op\t      54 allocs/op",
            "extra": "178344 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - ns/op",
            "value": 6460,
            "unit": "ns/op",
            "extra": "178344 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - B/op",
            "value": 12716,
            "unit": "B/op",
            "extra": "178344 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - allocs/op",
            "value": 54,
            "unit": "allocs/op",
            "extra": "178344 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime",
            "value": 6390,
            "unit": "ns/op\t   12716 B/op\t      54 allocs/op",
            "extra": "159520 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - ns/op",
            "value": 6390,
            "unit": "ns/op",
            "extra": "159520 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - B/op",
            "value": 12716,
            "unit": "B/op",
            "extra": "159520 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - allocs/op",
            "value": 54,
            "unit": "allocs/op",
            "extra": "159520 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jone Marius Vignes",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "committer": {
            "name": "Jone Marius Vignes",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "id": "ffddba4e121d8a3d4a2e4e101aab262a556990dd",
          "message": "chore(deps): bump mdfm to v0.3.1, which undoes a half-finished write\n\nv0.3.0 rewrites a file in place, which keeps its extended attributes,\nhard links and inode identity but makes a write that stops partway\nleave the new prefix in front of the old tail. v0.3.1 puts the original\nbytes back when that happens, using the copy UpdateFile already had in\nhand, so the last path that could mix old and new content in one file is\nclosed.\n\nThe README said a failed write leaves the file at its original length.\nThat was never right for a write that fails partway, and now the file is\nrestored instead, so the sentence says what happens: the bytes go back,\nand only mdid being killed mid-write can still leave a partial file.",
          "timestamp": "2026-10-22T20:58:36Z",
          "url": "https://github.com/inful/mdid/commit/ffddba4e121d8a3d4a2e4e101aab262a556990dd"
        },
        "date": 1795403752134,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkGenerateUID",
            "value": 147.1,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "7984996 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 147.1,
            "unit": "ns/op",
            "extra": "7984996 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "7984996 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "7984996 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 20349,
            "unit": "ns/op\t   39079 B/op\t     170 allocs/op",
            "extra": "59212 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 20349,
            "unit": "ns/op",
            "extra": "59212 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 39079,
            "unit": "B/op",
            "extra": "59212 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 170,
            "unit": "allocs/op",
            "extra": "59212 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 9371,
            "unit": "ns/op\t   10057 B/op\t      93 allocs/op",
            "extra": "129886 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 9371,
            "unit": "ns/op",
            "extra": "129886 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 10057,
            "unit": "B/op",
            "extra": "129886 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 93,
            "unit": "allocs/op",
            "extra": "129886 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID",
            "value": 458442,
            "unit": "ns/op\t   21460 B/op\t      92 allocs/op",
            "extra": "2265 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - ns/op",
            "value": 458442,
            "unit": "ns/op",
            "extra": "2265 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - B/op",
            "value": 21460,
            "unit": "B/op",
            "extra": "2265 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - allocs/op",
            "value": 92,
            "unit": "allocs/op",
            "extra": "2265 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID",
            "value": 44460,
            "unit": "ns/op\t   16723 B/op\t      96 allocs/op",
            "extra": "27165 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - ns/op",
            "value": 44460,
            "unit": "ns/op",
            "extra": "27165 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - B/op",
            "value": 16723,
            "unit": "B/op",
            "extra": "27165 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - allocs/op",
            "value": 96,
            "unit": "allocs/op",
            "extra": "27165 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected",
            "value": 1858,
            "unit": "ns/op\t     400 B/op\t       5 allocs/op",
            "extra": "599043 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - ns/op",
            "value": 1858,
            "unit": "ns/op",
            "extra": "599043 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - B/op",
            "value": 400,
            "unit": "B/op",
            "extra": "599043 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "599043 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect",
            "value": 309313,
            "unit": "ns/op\t     168 B/op\t       3 allocs/op",
            "extra": "4023 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - ns/op",
            "value": 309313,
            "unit": "ns/op",
            "extra": "4023 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - B/op",
            "value": 168,
            "unit": "B/op",
            "extra": "4023 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "4023 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument",
            "value": 9539,
            "unit": "ns/op\t   12716 B/op\t      54 allocs/op",
            "extra": "129549 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - ns/op",
            "value": 9539,
            "unit": "ns/op",
            "extra": "129549 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - B/op",
            "value": 12716,
            "unit": "B/op",
            "extra": "129549 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - allocs/op",
            "value": 54,
            "unit": "allocs/op",
            "extra": "129549 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime",
            "value": 9117,
            "unit": "ns/op\t   12716 B/op\t      54 allocs/op",
            "extra": "132376 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - ns/op",
            "value": 9117,
            "unit": "ns/op",
            "extra": "132376 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - B/op",
            "value": 12716,
            "unit": "B/op",
            "extra": "132376 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - allocs/op",
            "value": 54,
            "unit": "allocs/op",
            "extra": "132376 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jone Marius Vignes",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "committer": {
            "name": "Jone Marius Vignes",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "id": "ffddba4e121d8a3d4a2e4e101aab262a556990dd",
          "message": "chore(deps): bump mdfm to v0.3.1, which undoes a half-finished write\n\nv0.3.0 rewrites a file in place, which keeps its extended attributes,\nhard links and inode identity but makes a write that stops partway\nleave the new prefix in front of the old tail. v0.3.1 puts the original\nbytes back when that happens, using the copy UpdateFile already had in\nhand, so the last path that could mix old and new content in one file is\nclosed.\n\nThe README said a failed write leaves the file at its original length.\nThat was never right for a write that fails partway, and now the file is\nrestored instead, so the sentence says what happens: the bytes go back,\nand only mdid being killed mid-write can still leave a partial file.",
          "timestamp": "2026-10-22T20:58:36Z",
          "url": "https://github.com/inful/mdid/commit/ffddba4e121d8a3d4a2e4e101aab262a556990dd"
        },
        "date": 1796008626988,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkGenerateUID",
            "value": 167.8,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "7003276 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 167.8,
            "unit": "ns/op",
            "extra": "7003276 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "7003276 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "7003276 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 27370,
            "unit": "ns/op\t   39079 B/op\t     170 allocs/op",
            "extra": "43658 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 27370,
            "unit": "ns/op",
            "extra": "43658 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 39079,
            "unit": "B/op",
            "extra": "43658 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 170,
            "unit": "allocs/op",
            "extra": "43658 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 12533,
            "unit": "ns/op\t   10057 B/op\t      93 allocs/op",
            "extra": "94522 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 12533,
            "unit": "ns/op",
            "extra": "94522 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 10057,
            "unit": "B/op",
            "extra": "94522 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 93,
            "unit": "allocs/op",
            "extra": "94522 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID",
            "value": 377343,
            "unit": "ns/op\t   21460 B/op\t      92 allocs/op",
            "extra": "3123 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - ns/op",
            "value": 377343,
            "unit": "ns/op",
            "extra": "3123 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - B/op",
            "value": 21460,
            "unit": "B/op",
            "extra": "3123 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - allocs/op",
            "value": 92,
            "unit": "allocs/op",
            "extra": "3123 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID",
            "value": 59105,
            "unit": "ns/op\t   16723 B/op\t      96 allocs/op",
            "extra": "20149 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - ns/op",
            "value": 59105,
            "unit": "ns/op",
            "extra": "20149 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - B/op",
            "value": 16723,
            "unit": "B/op",
            "extra": "20149 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - allocs/op",
            "value": 96,
            "unit": "allocs/op",
            "extra": "20149 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected",
            "value": 1974,
            "unit": "ns/op\t     400 B/op\t       5 allocs/op",
            "extra": "583057 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - ns/op",
            "value": 1974,
            "unit": "ns/op",
            "extra": "583057 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - B/op",
            "value": 400,
            "unit": "B/op",
            "extra": "583057 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "583057 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect",
            "value": 185139,
            "unit": "ns/op\t     168 B/op\t       3 allocs/op",
            "extra": "6784 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - ns/op",
            "value": 185139,
            "unit": "ns/op",
            "extra": "6784 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - B/op",
            "value": 168,
            "unit": "B/op",
            "extra": "6784 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "6784 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument",
            "value": 13927,
            "unit": "ns/op\t   12716 B/op\t      54 allocs/op",
            "extra": "85953 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - ns/op",
            "value": 13927,
            "unit": "ns/op",
            "extra": "85953 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - B/op",
            "value": 12716,
            "unit": "B/op",
            "extra": "85953 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - allocs/op",
            "value": 54,
            "unit": "allocs/op",
            "extra": "85953 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime",
            "value": 14604,
            "unit": "ns/op\t   12716 B/op\t      54 allocs/op",
            "extra": "84063 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - ns/op",
            "value": 14604,
            "unit": "ns/op",
            "extra": "84063 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - B/op",
            "value": 12716,
            "unit": "B/op",
            "extra": "84063 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - allocs/op",
            "value": 54,
            "unit": "allocs/op",
            "extra": "84063 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jone Marius Vignes",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "committer": {
            "name": "Jone Marius Vignes",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "id": "ffddba4e121d8a3d4a2e4e101aab262a556990dd",
          "message": "chore(deps): bump mdfm to v0.3.1, which undoes a half-finished write\n\nv0.3.0 rewrites a file in place, which keeps its extended attributes,\nhard links and inode identity but makes a write that stops partway\nleave the new prefix in front of the old tail. v0.3.1 puts the original\nbytes back when that happens, using the copy UpdateFile already had in\nhand, so the last path that could mix old and new content in one file is\nclosed.\n\nThe README said a failed write leaves the file at its original length.\nThat was never right for a write that fails partway, and now the file is\nrestored instead, so the sentence says what happens: the bytes go back,\nand only mdid being killed mid-write can still leave a partial file.",
          "timestamp": "2026-10-22T20:58:36Z",
          "url": "https://github.com/inful/mdid/commit/ffddba4e121d8a3d4a2e4e101aab262a556990dd"
        },
        "date": 1796613407369,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkGenerateUID",
            "value": 203.2,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "6062392 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 203.2,
            "unit": "ns/op",
            "extra": "6062392 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "6062392 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "6062392 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 32036,
            "unit": "ns/op\t   39079 B/op\t     170 allocs/op",
            "extra": "34520 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 32036,
            "unit": "ns/op",
            "extra": "34520 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 39079,
            "unit": "B/op",
            "extra": "34520 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 170,
            "unit": "allocs/op",
            "extra": "34520 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 12617,
            "unit": "ns/op\t   10057 B/op\t      93 allocs/op",
            "extra": "94280 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 12617,
            "unit": "ns/op",
            "extra": "94280 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 10057,
            "unit": "B/op",
            "extra": "94280 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 93,
            "unit": "allocs/op",
            "extra": "94280 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID",
            "value": 352583,
            "unit": "ns/op\t   21460 B/op\t      92 allocs/op",
            "extra": "3284 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - ns/op",
            "value": 352583,
            "unit": "ns/op",
            "extra": "3284 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - B/op",
            "value": 21460,
            "unit": "B/op",
            "extra": "3284 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - allocs/op",
            "value": 92,
            "unit": "allocs/op",
            "extra": "3284 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID",
            "value": 56171,
            "unit": "ns/op\t   16723 B/op\t      96 allocs/op",
            "extra": "21404 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - ns/op",
            "value": 56171,
            "unit": "ns/op",
            "extra": "21404 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - B/op",
            "value": 16723,
            "unit": "B/op",
            "extra": "21404 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - allocs/op",
            "value": 96,
            "unit": "allocs/op",
            "extra": "21404 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected",
            "value": 1984,
            "unit": "ns/op\t     400 B/op\t       5 allocs/op",
            "extra": "547803 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - ns/op",
            "value": 1984,
            "unit": "ns/op",
            "extra": "547803 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - B/op",
            "value": 400,
            "unit": "B/op",
            "extra": "547803 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "547803 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect",
            "value": 175880,
            "unit": "ns/op\t     168 B/op\t       3 allocs/op",
            "extra": "6798 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - ns/op",
            "value": 175880,
            "unit": "ns/op",
            "extra": "6798 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - B/op",
            "value": 168,
            "unit": "B/op",
            "extra": "6798 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "6798 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument",
            "value": 13912,
            "unit": "ns/op\t   12716 B/op\t      54 allocs/op",
            "extra": "89086 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - ns/op",
            "value": 13912,
            "unit": "ns/op",
            "extra": "89086 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - B/op",
            "value": 12716,
            "unit": "B/op",
            "extra": "89086 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - allocs/op",
            "value": 54,
            "unit": "allocs/op",
            "extra": "89086 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime",
            "value": 14111,
            "unit": "ns/op\t   12716 B/op\t      54 allocs/op",
            "extra": "89746 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - ns/op",
            "value": 14111,
            "unit": "ns/op",
            "extra": "89746 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - B/op",
            "value": 12716,
            "unit": "B/op",
            "extra": "89746 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - allocs/op",
            "value": 54,
            "unit": "allocs/op",
            "extra": "89746 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jone Marius Vignes",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "committer": {
            "name": "Jone Marius Vignes",
            "username": "inful",
            "email": "inful@users.noreply.github.com"
          },
          "id": "ffddba4e121d8a3d4a2e4e101aab262a556990dd",
          "message": "chore(deps): bump mdfm to v0.3.1, which undoes a half-finished write\n\nv0.3.0 rewrites a file in place, which keeps its extended attributes,\nhard links and inode identity but makes a write that stops partway\nleave the new prefix in front of the old tail. v0.3.1 puts the original\nbytes back when that happens, using the copy UpdateFile already had in\nhand, so the last path that could mix old and new content in one file is\nclosed.\n\nThe README said a failed write leaves the file at its original length.\nThat was never right for a write that fails partway, and now the file is\nrestored instead, so the sentence says what happens: the bytes go back,\nand only mdid being killed mid-write can still leave a partial file.",
          "timestamp": "2026-10-22T20:58:36Z",
          "url": "https://github.com/inful/mdid/commit/ffddba4e121d8a3d4a2e4e101aab262a556990dd"
        },
        "date": 1797218354434,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkGenerateUID",
            "value": 139.7,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "8347774 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - ns/op",
            "value": 139.7,
            "unit": "ns/op",
            "extra": "8347774 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "8347774 times\n4 procs"
          },
          {
            "name": "BenchmarkGenerateUID - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "8347774 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID",
            "value": 19388,
            "unit": "ns/op\t   39079 B/op\t     170 allocs/op",
            "extra": "62196 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - ns/op",
            "value": 19388,
            "unit": "ns/op",
            "extra": "62196 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - B/op",
            "value": 39079,
            "unit": "B/op",
            "extra": "62196 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentAddUID - allocs/op",
            "value": 170,
            "unit": "allocs/op",
            "extra": "62196 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID",
            "value": 8860,
            "unit": "ns/op\t   10057 B/op\t      93 allocs/op",
            "extra": "136294 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - ns/op",
            "value": 8860,
            "unit": "ns/op",
            "extra": "136294 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - B/op",
            "value": 10057,
            "unit": "B/op",
            "extra": "136294 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessContentExistingUID - allocs/op",
            "value": 93,
            "unit": "allocs/op",
            "extra": "136294 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID",
            "value": 1183860,
            "unit": "ns/op\t   21460 B/op\t      92 allocs/op",
            "extra": "925 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - ns/op",
            "value": 1183860,
            "unit": "ns/op",
            "extra": "925 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - B/op",
            "value": 21460,
            "unit": "B/op",
            "extra": "925 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileAddUID - allocs/op",
            "value": 92,
            "unit": "allocs/op",
            "extra": "925 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID",
            "value": 40174,
            "unit": "ns/op\t   16723 B/op\t      96 allocs/op",
            "extra": "29968 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - ns/op",
            "value": 40174,
            "unit": "ns/op",
            "extra": "29968 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - B/op",
            "value": 16723,
            "unit": "B/op",
            "extra": "29968 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileExistingUID - allocs/op",
            "value": 96,
            "unit": "allocs/op",
            "extra": "29968 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected",
            "value": 1785,
            "unit": "ns/op\t     400 B/op\t       5 allocs/op",
            "extra": "610410 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - ns/op",
            "value": 1785,
            "unit": "ns/op",
            "extra": "610410 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - B/op",
            "value": 400,
            "unit": "B/op",
            "extra": "610410 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessFileSymlinkRejected - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "610410 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect",
            "value": 297668,
            "unit": "ns/op\t     168 B/op\t       3 allocs/op",
            "extra": "4821 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - ns/op",
            "value": 297668,
            "unit": "ns/op",
            "extra": "4821 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - B/op",
            "value": 168,
            "unit": "B/op",
            "extra": "4821 times\n4 procs"
          },
          {
            "name": "BenchmarkWriteFileDirect - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "4821 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument",
            "value": 8158,
            "unit": "ns/op\t   12716 B/op\t      54 allocs/op",
            "extra": "141909 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - ns/op",
            "value": 8158,
            "unit": "ns/op",
            "extra": "141909 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - B/op",
            "value": 12716,
            "unit": "B/op",
            "extra": "141909 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocument - allocs/op",
            "value": 54,
            "unit": "allocs/op",
            "extra": "141909 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime",
            "value": 8202,
            "unit": "ns/op\t   12716 B/op\t      54 allocs/op",
            "extra": "144489 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - ns/op",
            "value": 8202,
            "unit": "ns/op",
            "extra": "144489 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - B/op",
            "value": 12716,
            "unit": "B/op",
            "extra": "144489 times\n4 procs"
          },
          {
            "name": "BenchmarkProcessDocumentAtTime - allocs/op",
            "value": 54,
            "unit": "allocs/op",
            "extra": "144489 times\n4 procs"
          }
        ]
      }
    ]
  }
}