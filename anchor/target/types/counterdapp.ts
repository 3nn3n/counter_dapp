/**
 * Program IDL in camelCase format in order to be used in JS/TS.
 *
 * Note that this is only a type helper and is not the actual IDL. The original
 * IDL can be found at `target/idl/counterdapp.json`.
 */
export type Counterdapp = {
  "address": "JAVuBXeBZqXNtS73azhBDAoYaaAFfo4gWXoZe2e7Jf8H",
  "metadata": {
    "name": "counterdapp",
    "version": "0.1.0",
    "spec": "0.1.0",
    "description": "Created with Anchor"
  },
  "instructions": [
    {
      "name": "decrementCounter",
      "discriminator": [
        169,
        37,
        242,
        230,
        169,
        126,
        245,
        38
      ],
      "accounts": [
        {
          "name": "signer",
          "signer": true
        },
        {
          "name": "counter",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "arg",
                "path": "counterId"
              }
            ]
          }
        }
      ],
      "args": [
        {
          "name": "counterId",
          "type": "u64"
        }
      ]
    },
    {
      "name": "incrementCounter",
      "discriminator": [
        16,
        125,
        2,
        171,
        73,
        24,
        207,
        229
      ],
      "accounts": [
        {
          "name": "signer",
          "signer": true
        },
        {
          "name": "counter",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "arg",
                "path": "counterId"
              }
            ]
          }
        }
      ],
      "args": [
        {
          "name": "counterId",
          "type": "u64"
        }
      ]
    },
    {
      "name": "initializeCounter",
      "discriminator": [
        67,
        89,
        100,
        87,
        231,
        172,
        35,
        124
      ],
      "accounts": [
        {
          "name": "signer",
          "writable": true,
          "signer": true
        },
        {
          "name": "counter",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "arg",
                "path": "counterId"
              }
            ]
          }
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "counterId",
          "type": "u64"
        }
      ]
    },
    {
      "name": "resetCounter",
      "discriminator": [
        245,
        154,
        57,
        72,
        251,
        63,
        131,
        79
      ],
      "accounts": [
        {
          "name": "signer",
          "signer": true
        },
        {
          "name": "counter",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "arg",
                "path": "counterId"
              }
            ]
          }
        }
      ],
      "args": [
        {
          "name": "counterId",
          "type": "u64"
        }
      ]
    }
  ],
  "accounts": [
    {
      "name": "counter",
      "discriminator": [
        255,
        176,
        4,
        245,
        188,
        253,
        124,
        25
      ]
    }
  ],
  "types": [
    {
      "name": "counter",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "counterId",
            "type": "u64"
          },
          {
            "name": "counterAmount",
            "type": "u64"
          }
        ]
      }
    }
  ]
};
