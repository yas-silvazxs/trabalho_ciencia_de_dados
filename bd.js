/* Base de dados dos cursos (UEPG e UTFPR).
   Fonte unica de verdade das tabelas, metricas e graficos do site.
   Carregue este arquivo antes dos demais scripts. */
const db = {
  "cursos": [
    {
      "id": 1,
      "nome": "Administração",
      "instituicao": "UEPG",
      "grupo": "Administração",
      "pagina": "administracao.html",
      "modalidade": "Bacharelado",
      "salariosAtuais": [
        {
          "cargo": "Administrador / Gestor de Empresas",
          "salario": 4042,
          "referencia": "Indeed — salário-base médio"
        }
      ],
      "cotas": [
        {
          "ano": "2016",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 10,
              "notaMinima": 1902
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 189,
              "notaMinima": 2559
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 15,
              "candidatos": 219,
              "notaMinima": 2976
            }
          ]
        },
        {
          "ano": "2017",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 3,
              "candidatos": 8,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 0,
              "candidatos": 0,
              "notaMinima": 2301
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 170,
              "notaMinima": 2895
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 15,
              "candidatos": 173,
              "notaMinima": 3143
            }
          ]
        },
        {
          "ano": "2018",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 4,
              "notaMinima": 2287
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 131,
              "notaMinima": 2906
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 15,
              "candidatos": 188,
              "notaMinima": 3351
            }
          ]
        },
        {
          "ano": "2019",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 5,
              "notaMinima": 2658
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 155,
              "notaMinima": 2735
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 15,
              "candidatos": 176,
              "notaMinima": 3139
            }
          ]
        },
        {
          "ano": "2020",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 6,
              "candidatos": 7,
              "notaMinima": 2129
            },
            {
              "tipo": "Escola pública",
              "vagas": 24,
              "candidatos": 121,
              "notaMinima": 2699
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 30,
              "candidatos": 139,
              "notaMinima": 2985
            }
          ]
        },
        {
          "ano": "2021 (Primavera)",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 8,
              "notaMinima": 2449
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 125,
              "notaMinima": 3078
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 15,
              "candidatos": 194,
              "notaMinima": 3658
            }
          ]
        },
        {
          "ano": "2022",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 3,
              "candidatos": 6,
              "notaMinima": 1381
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 6,
              "candidatos": 8,
              "notaMinima": 1376
            },
            {
              "tipo": "Escola pública",
              "vagas": 24,
              "candidatos": 152,
              "notaMinima": 2716
            },
            {
              "tipo": "PcD",
              "vagas": 3,
              "candidatos": 2,
              "notaMinima": 1929
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 24,
              "candidatos": 130,
              "notaMinima": 3302
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 3,
              "candidatos": 6,
              "notaMinima": 2334
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 6,
              "candidatos": 7,
              "notaMinima": 2117
            },
            {
              "tipo": "Escola pública",
              "vagas": 24,
              "candidatos": 130,
              "notaMinima": 2734
            },
            {
              "tipo": "PcD",
              "vagas": 3,
              "candidatos": 3,
              "notaMinima": 2643
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 24,
              "candidatos": 86,
              "notaMinima": 3313
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 3,
              "candidatos": 3,
              "notaMinima": 2262
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 6,
              "candidatos": 12,
              "notaMinima": 2065
            },
            {
              "tipo": "Escola pública",
              "vagas": 8,
              "candidatos": 96,
              "notaMinima": 3277
            },
            {
              "tipo": "PcD",
              "vagas": 3,
              "candidatos": 2,
              "notaMinima": 1833
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 24,
              "candidatos": 101,
              "notaMinima": 3522
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 3,
              "candidatos": 5,
              "notaMinima": 2171
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 6,
              "candidatos": 14,
              "notaMinima": 2575
            },
            {
              "tipo": "Escola pública",
              "vagas": 8,
              "candidatos": 99,
              "notaMinima": 3171
            },
            {
              "tipo": "PcD",
              "vagas": 3,
              "candidatos": 3,
              "notaMinima": 897
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 24,
              "candidatos": 91,
              "notaMinima": 3419
            }
          ]
        }
      ]
    },
    {
      "id": 2,
      "nome": "Administração (Comércio Exterior)",
      "instituicao": "UEPG",
      "grupo": "Administração (Comércio Exterior)",
      "pagina": "administracao-comercio-exterior.html",
      "modalidade": "Bacharelado",
      "salariosAtuais": [
        {
          "cargo": "Administrador de Comércio Exterior / Gestor Internacional",
          "salario": 17126,
          "referencia": "Indeed — salário-base médio"
        }
      ],
      "cotas": [
        {
          "ano": "2016",
          "tipoCota": [
            {
              "tipo": "Escola pública",
              "vagas": 7,
              "candidatos": 46,
              "notaMinima": 2148
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 7,
              "candidatos": 77,
              "notaMinima": 3198
            }
          ]
        },
        {
          "ano": "2018",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 5,
              "notaMinima": 2912
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 26,
              "notaMinima": 2621
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 8,
              "candidatos": 53,
              "notaMinima": 3663
            }
          ]
        },
        {
          "ano": "2019",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 1,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 40,
              "notaMinima": 2823
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 8,
              "candidatos": 58,
              "notaMinima": 3413
            }
          ]
        },
        {
          "ano": "2020",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 4,
              "notaMinima": 2586
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 25,
              "notaMinima": 2030
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 15,
              "candidatos": 59,
              "notaMinima": 3041
            }
          ]
        },
        {
          "ano": "2021 (Primavera)",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": 2856
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 24,
              "notaMinima": 3206
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 7,
              "candidatos": 64,
              "notaMinima": 4072
            }
          ]
        },
        {
          "ano": "2022",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": 2556
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 1,
              "notaMinima": 1326
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 32,
              "notaMinima": 2448
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": 1684
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 56,
              "notaMinima": 3480
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": 3479
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 2,
              "notaMinima": 2499
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 37,
              "notaMinima": 2572
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 42,
              "notaMinima": 3585
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 2,
              "notaMinima": 1912
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 4,
              "candidatos": 1,
              "notaMinima": 2859
            },
            {
              "tipo": "Escola pública",
              "vagas": 5,
              "candidatos": 30,
              "notaMinima": 2625
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 14,
              "candidatos": 45,
              "notaMinima": 3386
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 4,
              "candidatos": 1,
              "notaMinima": 2510
            },
            {
              "tipo": "Escola pública",
              "vagas": 5,
              "candidatos": 34,
              "notaMinima": 2505
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 14,
              "candidatos": 41,
              "notaMinima": 3565
            }
          ]
        }
      ]
    },
    {
      "id": 3,
      "nome": "Agronomia",
      "instituicao": "UEPG",
      "grupo": "Agronomia",
      "pagina": "agronomia.html",
      "modalidade": "Bacharelado",
      "salariosAtuais": [
        {
          "cargo": "Agrônomo",
          "salario": 3980,
          "referencia": "Indeed — salário-base médio"
        }
      ],
      "cotas": [
        {
          "ano": "2016",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 11,
              "notaMinima": 2338
            },
            {
              "tipo": "Escola pública",
              "vagas": 9,
              "candidatos": 207,
              "notaMinima": 2763
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 223,
              "notaMinima": 3567
            }
          ]
        },
        {
          "ano": "2018",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 4,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 9,
              "candidatos": 125,
              "notaMinima": 2776
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 10,
              "candidatos": 176,
              "notaMinima": 3728
            }
          ]
        },
        {
          "ano": "2019",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 8,
              "notaMinima": 2242
            },
            {
              "tipo": "Escola pública",
              "vagas": 9,
              "candidatos": 94,
              "notaMinima": 2674
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 174,
              "notaMinima": 3647
            }
          ]
        },
        {
          "ano": "2020",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 5,
              "candidatos": 4,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 18,
              "candidatos": 87,
              "notaMinima": 2360
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 22,
              "candidatos": 210,
              "notaMinima": 3247
            }
          ]
        },
        {
          "ano": "2021 (Primavera)",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 4,
              "notaMinima": 2286
            },
            {
              "tipo": "Escola pública",
              "vagas": 9,
              "candidatos": 97,
              "notaMinima": 2945
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 206,
              "notaMinima": 3689
            }
          ]
        },
        {
          "ano": "2022",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 2,
              "notaMinima": 2306
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 5,
              "candidatos": 11,
              "notaMinima": 1883
            },
            {
              "tipo": "Escola pública",
              "vagas": 18,
              "candidatos": 135,
              "notaMinima": 2634
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 3,
              "notaMinima": 2558
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 18,
              "candidatos": 174,
              "notaMinima": 3440
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 4,
              "notaMinima": 1894
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 5,
              "candidatos": 7,
              "notaMinima": 2207
            },
            {
              "tipo": "Escola pública",
              "vagas": 18,
              "candidatos": 100,
              "notaMinima": 2788
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 3,
              "notaMinima": 1987
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 18,
              "candidatos": 153,
              "notaMinima": 3877
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 3,
              "candidatos": 4,
              "notaMinima": 2352
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 5,
              "candidatos": 4,
              "notaMinima": 2135
            },
            {
              "tipo": "Escola pública",
              "vagas": 7,
              "candidatos": 109,
              "notaMinima": 3085
            },
            {
              "tipo": "PcD",
              "vagas": 3,
              "candidatos": 2,
              "notaMinima": 1798
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 20,
              "candidatos": 129,
              "notaMinima": 3719
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 3,
              "candidatos": 12,
              "notaMinima": 3032
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 5,
              "candidatos": 6,
              "notaMinima": 2183
            },
            {
              "tipo": "Escola pública",
              "vagas": 7,
              "candidatos": 90,
              "notaMinima": 3195
            },
            {
              "tipo": "PcD",
              "vagas": 3,
              "candidatos": 3,
              "notaMinima": 2249
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 20,
              "candidatos": 132,
              "notaMinima": 3796
            }
          ]
        }
      ]
    },
    {
      "id": 4,
      "nome": "Artes Visuais - licenciatura",
      "instituicao": "UEPG",
      "grupo": "Artes Visuais",
      "pagina": "artes-visuais.html",
      "modalidade": "Licenciatura",
      "salariosAtuais": [
        {
          "cargo": "Professor de Artes Visuais",
          "salario": 2629,
          "referencia": "Indeed — salário-base médio"
        }
      ],
      "cotas": [
        {
          "ano": "2016",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 1,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 8,
              "candidatos": 41,
              "notaMinima": 2354
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 49,
              "notaMinima": 2596
            }
          ]
        },
        {
          "ano": "2018",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 1,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 8,
              "candidatos": 30,
              "notaMinima": 2840
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 41,
              "notaMinima": 3081
            }
          ]
        },
        {
          "ano": "2019",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 4,
              "notaMinima": 2201
            },
            {
              "tipo": "Escola pública",
              "vagas": 7,
              "candidatos": 27,
              "notaMinima": 2540
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 36,
              "notaMinima": 3329
            }
          ]
        },
        {
          "ano": "2020",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 7,
              "candidatos": 15,
              "notaMinima": 2079
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 32,
              "notaMinima": 2773
            }
          ]
        },
        {
          "ano": "2022",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 1,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 5,
              "notaMinima": 1981
            },
            {
              "tipo": "Escola pública",
              "vagas": 7,
              "candidatos": 22,
              "notaMinima": 2633
            },
            {
              "tipo": "PcD",
              "vagas": 1,
              "candidatos": 3,
              "notaMinima": 3942
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 7,
              "candidatos": 25,
              "notaMinima": 3114
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 1,
              "candidatos": 1,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 8,
              "notaMinima": 3163
            },
            {
              "tipo": "Escola pública",
              "vagas": 7,
              "candidatos": 80,
              "notaMinima": 2753
            },
            {
              "tipo": "PcD",
              "vagas": 1,
              "candidatos": 3,
              "notaMinima": 2744
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 7,
              "candidatos": 59,
              "notaMinima": 3539
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 1,
              "candidatos": 4,
              "notaMinima": 3229
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 3,
              "notaMinima": 2462
            },
            {
              "tipo": "Escola pública",
              "vagas": 3,
              "candidatos": 63,
              "notaMinima": 3566
            },
            {
              "tipo": "PcD",
              "vagas": 1,
              "candidatos": 6,
              "notaMinima": 2372
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 56,
              "notaMinima": 3945
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 1,
              "candidatos": 3,
              "notaMinima": 3512
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 4,
              "notaMinima": 2648
            },
            {
              "tipo": "Escola pública",
              "vagas": 3,
              "candidatos": 52,
              "notaMinima": 3130
            },
            {
              "tipo": "PcD",
              "vagas": 1,
              "candidatos": 10,
              "notaMinima": 2747
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 32,
              "notaMinima": 3642
            }
          ]
        }
      ]
    },
    {
      "id": 5,
      "nome": "Ciências Biológicas - bacharelado",
      "instituicao": "UEPG",
      "grupo": "Ciências Biológicas",
      "pagina": "ciencias-biologicas.html",
      "modalidade": "Bacharelado",
      "salariosAtuais": [
        {
          "cargo": "Biólogo",
          "salario": 3751,
          "referencia": "Indeed — salário-base médio"
        }
      ],
      "cotas": [
        {
          "ano": "2016",
          "tipoCota": [
            {
              "tipo": "Escola pública",
              "vagas": 5,
              "candidatos": 40,
              "notaMinima": 2393
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 4,
              "candidatos": 68,
              "notaMinima": 3663
            }
          ]
        },
        {
          "ano": "2018",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 3,
              "notaMinima": 2608
            },
            {
              "tipo": "Escola pública",
              "vagas": 4,
              "candidatos": 32,
              "notaMinima": 2886
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 4,
              "candidatos": 46,
              "notaMinima": 3409
            }
          ]
        },
        {
          "ano": "2019",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 3,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 4,
              "candidatos": 31,
              "notaMinima": 2737
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 4,
              "candidatos": 53,
              "notaMinima": 3511
            }
          ]
        },
        {
          "ano": "2020",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 8,
              "candidatos": 30,
              "notaMinima": 2146
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 49,
              "notaMinima": 3073
            }
          ]
        },
        {
          "ano": "2021 (Primavera)",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 2,
              "notaMinima": 2473
            },
            {
              "tipo": "Escola pública",
              "vagas": 4,
              "candidatos": 17,
              "notaMinima": 2744
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 5,
              "candidatos": 56,
              "notaMinima": 3650
            }
          ]
        },
        {
          "ano": "2022",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 1,
              "candidatos": 1,
              "notaMinima": 2595
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 2,
              "notaMinima": 2133
            },
            {
              "tipo": "Escola pública",
              "vagas": 8,
              "candidatos": 29,
              "notaMinima": 2410
            },
            {
              "tipo": "PcD",
              "vagas": 1,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 7,
              "candidatos": 53,
              "notaMinima": 3525
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 1,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 2,
              "notaMinima": 2298
            },
            {
              "tipo": "Escola pública",
              "vagas": 8,
              "candidatos": 34,
              "notaMinima": 2765
            },
            {
              "tipo": "PcD",
              "vagas": 1,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 7,
              "candidatos": 45,
              "notaMinima": 3842
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 2,
              "notaMinima": 2305
            },
            {
              "tipo": "Escola pública",
              "vagas": 4,
              "candidatos": 31,
              "notaMinima": 2788
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 3,
              "notaMinima": 1635
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 37,
              "notaMinima": 3547
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 3,
              "notaMinima": 2435
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 3,
              "notaMinima": 2993
            },
            {
              "tipo": "Escola pública",
              "vagas": 4,
              "candidatos": 37,
              "notaMinima": 3136
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 3,
              "notaMinima": 2798
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 47,
              "notaMinima": 3773
            }
          ]
        }
      ]
    },
    {
      "id": 6,
      "nome": "Ciências Biológicas - licenciatura (Matutino)",
      "instituicao": "UEPG",
      "grupo": "Ciências Biológicas",
      "pagina": "ciencias-biologicas.html",
      "modalidade": "Licenciatura - Matutino",
      "salariosAtuais": [
        {
          "cargo": "Professor de Biologia",
          "salario": 2696,
          "referencia": "Indeed — salário-base médio"
        }
      ],
      "cotas": [
        {
          "ano": "2016",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 2,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 4,
              "candidatos": 21,
              "notaMinima": 2162
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 4,
              "candidatos": 23,
              "notaMinima": 2898
            }
          ]
        },
        {
          "ano": "2018",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 1,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 4,
              "candidatos": 10,
              "notaMinima": 2109
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 4,
              "candidatos": 28,
              "notaMinima": 3329
            }
          ]
        },
        {
          "ano": "2019",
          "tipoCota": [
            {
              "tipo": "Escola pública",
              "vagas": 5,
              "candidatos": 13,
              "notaMinima": 2718
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 4,
              "candidatos": 31,
              "notaMinima": 3288
            }
          ]
        },
        {
          "ano": "2020",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 8,
              "candidatos": 12,
              "notaMinima": 1859
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 25,
              "notaMinima": 2508
            }
          ]
        },
        {
          "ano": "2021 (Primavera)",
          "tipoCota": [
            {
              "tipo": "Escola pública",
              "vagas": 5,
              "candidatos": 3,
              "notaMinima": 2519
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 5,
              "candidatos": 11,
              "notaMinima": 2119
            }
          ]
        },
        {
          "ano": "2022",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 1,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 8,
              "candidatos": 3,
              "notaMinima": 2182
            },
            {
              "tipo": "PcD",
              "vagas": 1,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 7,
              "candidatos": 11,
              "notaMinima": 1520
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 1,
              "candidatos": 1,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 3,
              "notaMinima": 2041
            },
            {
              "tipo": "Escola pública",
              "vagas": 8,
              "candidatos": 52,
              "notaMinima": 2560
            },
            {
              "tipo": "PcD",
              "vagas": 1,
              "candidatos": 2,
              "notaMinima": 3663
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 7,
              "candidatos": 44,
              "notaMinima": 3552
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 1,
              "candidatos": 1,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 3,
              "candidatos": 24,
              "notaMinima": 2873
            },
            {
              "tipo": "PcD",
              "vagas": 1,
              "candidatos": 2,
              "notaMinima": 3068
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 7,
              "candidatos": 55,
              "notaMinima": 4004
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 1,
              "candidatos": 1,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 2,
              "notaMinima": 1811
            },
            {
              "tipo": "Escola pública",
              "vagas": 3,
              "candidatos": 34,
              "notaMinima": 3187
            },
            {
              "tipo": "PcD",
              "vagas": 1,
              "candidatos": 1,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 7,
              "candidatos": 31,
              "notaMinima": 3837
            }
          ]
        }
      ]
    },
    {
      "id": 7,
      "nome": "Ciências Biológicas - licenciatura (Noturno)",
      "instituicao": "UEPG",
      "grupo": "Ciências Biológicas",
      "pagina": "ciencias-biologicas.html",
      "modalidade": "Licenciatura - Noturno",
      "salariosAtuais": [
        {
          "cargo": "Professor de Biologia",
          "salario": 2696,
          "referencia": "Indeed — salário-base médio"
        }
      ],
      "cotas": [
        {
          "ano": "2016",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 5,
              "notaMinima": 2833
            },
            {
              "tipo": "Escola pública",
              "vagas": 4,
              "candidatos": 51,
              "notaMinima": 2606
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 4,
              "candidatos": 51,
              "notaMinima": 3084
            }
          ]
        },
        {
          "ano": "2018",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 2,
              "notaMinima": 2337
            },
            {
              "tipo": "Escola pública",
              "vagas": 4,
              "candidatos": 36,
              "notaMinima": 2437
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 4,
              "candidatos": 28,
              "notaMinima": 2770
            }
          ]
        },
        {
          "ano": "2019",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 3,
              "notaMinima": 2219
            },
            {
              "tipo": "Escola pública",
              "vagas": 4,
              "candidatos": 33,
              "notaMinima": 2711
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 4,
              "candidatos": 42,
              "notaMinima": 3215
            }
          ]
        },
        {
          "ano": "2020",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 8,
              "candidatos": 26,
              "notaMinima": 2250
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 29,
              "notaMinima": 2405
            }
          ]
        },
        {
          "ano": "2021 (Primavera)",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 3,
              "notaMinima": 2091
            },
            {
              "tipo": "Escola pública",
              "vagas": 4,
              "candidatos": 19,
              "notaMinima": 2891
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 5,
              "candidatos": 21,
              "notaMinima": 3061
            }
          ]
        },
        {
          "ano": "2022",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 1,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 8,
              "candidatos": 33,
              "notaMinima": 2344
            },
            {
              "tipo": "PcD",
              "vagas": 1,
              "candidatos": 1,
              "notaMinima": 1964
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 7,
              "candidatos": 9,
              "notaMinima": 2650
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 1,
              "candidatos": 7,
              "notaMinima": 2226
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 11,
              "notaMinima": 1802
            },
            {
              "tipo": "Escola pública",
              "vagas": 8,
              "candidatos": 124,
              "notaMinima": 3009
            },
            {
              "tipo": "PcD",
              "vagas": 1,
              "candidatos": 1,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 7,
              "candidatos": 79,
              "notaMinima": 3137
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 1,
              "candidatos": 2,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 5,
              "notaMinima": 2353
            },
            {
              "tipo": "Escola pública",
              "vagas": 3,
              "candidatos": 79,
              "notaMinima": 2864
            },
            {
              "tipo": "PcD",
              "vagas": 1,
              "candidatos": 1,
              "notaMinima": 3296
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 7,
              "candidatos": 63,
              "notaMinima": 3743
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 1,
              "candidatos": 1,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 4,
              "notaMinima": 2432
            },
            {
              "tipo": "Escola pública",
              "vagas": 3,
              "candidatos": 45,
              "notaMinima": 3129
            },
            {
              "tipo": "PcD",
              "vagas": 1,
              "candidatos": 2,
              "notaMinima": 3628
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 7,
              "candidatos": 38,
              "notaMinima": 3673
            }
          ]
        }
      ]
    },
    {
      "id": 8,
      "nome": "Ciências Contábeis (Matutino)",
      "instituicao": "UEPG",
      "grupo": "Ciências Contábeis",
      "pagina": "ciencias-contabeis.html",
      "modalidade": "Bacharelado - Matutino",
      "salariosAtuais": [
        {
          "cargo": "Contador",
          "salario": 4608,
          "referencia": "Indeed — salário-base médio"
        }
      ],
      "cotas": [
        {
          "ano": "2016",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 2,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 34,
              "notaMinima": 2379
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 7,
              "candidatos": 46,
              "notaMinima": 2479
            }
          ]
        },
        {
          "ano": "2018",
          "tipoCota": [
            {
              "tipo": "Escola pública",
              "vagas": 7,
              "candidatos": 27,
              "notaMinima": 2295
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 8,
              "candidatos": 46,
              "notaMinima": 2753
            }
          ]
        },
        {
          "ano": "2019",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 6,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 32,
              "notaMinima": 2782
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 8,
              "candidatos": 35,
              "notaMinima": 2760
            }
          ]
        },
        {
          "ano": "2020",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 1,
              "notaMinima": 2134
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 21,
              "notaMinima": 2234
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 15,
              "candidatos": 34,
              "notaMinima": 2603
            }
          ]
        },
        {
          "ano": "2021 (Primavera)",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": 2782
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 16,
              "notaMinima": 2837
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 7,
              "candidatos": 26,
              "notaMinima": 3196
            }
          ]
        },
        {
          "ano": "2022",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 2,
              "notaMinima": 2522
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 22,
              "notaMinima": 2169
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 20,
              "notaMinima": 2909
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": 2099
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 2,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 14,
              "notaMinima": 1965
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 12,
              "notaMinima": 2388
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 2,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 4,
              "candidatos": 16,
              "notaMinima": 1887
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 21,
              "notaMinima": 3002
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 2,
              "notaMinima": 2458
            },
            {
              "tipo": "Escola pública",
              "vagas": 4,
              "candidatos": 21,
              "notaMinima": 2520
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 15,
              "notaMinima": 3093
            }
          ]
        }
      ]
    },
    {
      "id": 9,
      "nome": "Ciências Contábeis (Noturno)",
      "instituicao": "UEPG",
      "grupo": "Ciências Contábeis",
      "pagina": "ciencias-contabeis.html",
      "modalidade": "Bacharelado - Noturno",
      "salariosAtuais": [
        {
          "cargo": "Contador",
          "salario": 4608,
          "referencia": "Indeed — salário-base médio"
        }
      ],
      "cotas": [
        {
          "ano": "2016",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 9,
              "notaMinima": 1969
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 143,
              "notaMinima": 2563
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 15,
              "candidatos": 115,
              "notaMinima": 2425
            }
          ]
        },
        {
          "ano": "2018",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 5,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 83,
              "notaMinima": 2546
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 15,
              "candidatos": 106,
              "notaMinima": 2999
            }
          ]
        },
        {
          "ano": "2019",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 3,
              "notaMinima": 2570
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 104,
              "notaMinima": 2847
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 15,
              "candidatos": 102,
              "notaMinima": 3202
            }
          ]
        },
        {
          "ano": "2020",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 6,
              "candidatos": 11,
              "notaMinima": 1935
            },
            {
              "tipo": "Escola pública",
              "vagas": 24,
              "candidatos": 54,
              "notaMinima": 2572
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 30,
              "candidatos": 59,
              "notaMinima": 2219
            }
          ]
        },
        {
          "ano": "2021 (Primavera)",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 1,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 70,
              "notaMinima": 3008
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 15,
              "candidatos": 86,
              "notaMinima": 3266
            }
          ]
        },
        {
          "ano": "2022",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 3,
              "candidatos": 2,
              "notaMinima": 2226
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 6,
              "candidatos": 5,
              "notaMinima": 1824
            },
            {
              "tipo": "Escola pública",
              "vagas": 24,
              "candidatos": 71,
              "notaMinima": 2527
            },
            {
              "tipo": "PcD",
              "vagas": 3,
              "candidatos": 1,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 24,
              "candidatos": 60,
              "notaMinima": 2947
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 3,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 6,
              "candidatos": 5,
              "notaMinima": 2271
            },
            {
              "tipo": "Escola pública",
              "vagas": 24,
              "candidatos": 72,
              "notaMinima": 2556
            },
            {
              "tipo": "PcD",
              "vagas": 3,
              "candidatos": 1,
              "notaMinima": 2346
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 24,
              "candidatos": 49,
              "notaMinima": 2953
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 3,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 6,
              "candidatos": 8,
              "notaMinima": 2027
            },
            {
              "tipo": "Escola pública",
              "vagas": 8,
              "candidatos": 63,
              "notaMinima": 2587
            },
            {
              "tipo": "PcD",
              "vagas": 3,
              "candidatos": 2,
              "notaMinima": 2287
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 24,
              "candidatos": 43,
              "notaMinima": 2975
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 3,
              "candidatos": 3,
              "notaMinima": 2660
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 6,
              "candidatos": 8,
              "notaMinima": 2379
            },
            {
              "tipo": "Escola pública",
              "vagas": 8,
              "candidatos": 63,
              "notaMinima": 2739
            },
            {
              "tipo": "PcD",
              "vagas": 3,
              "candidatos": 2,
              "notaMinima": 2037
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 24,
              "candidatos": 38,
              "notaMinima": 2968
            }
          ]
        }
      ]
    },
    {
      "id": 10,
      "nome": "Ciências Econômicas (Matutino)",
      "instituicao": "UEPG",
      "grupo": "Ciências Econômicas",
      "pagina": "ciencias-economicas.html",
      "modalidade": "Bacharelado - Matutino",
      "salariosAtuais": [
        {
          "cargo": "Economista",
          "salario": 4971,
          "referencia": "Indeed — salário-base médio"
        }
      ],
      "cotas": [
        {
          "ano": "2016",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 2,
              "notaMinima": 1819
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 21,
              "notaMinima": 2344
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 7,
              "candidatos": 28,
              "notaMinima": 2506
            }
          ]
        },
        {
          "ano": "2018",
          "tipoCota": [
            {
              "tipo": "Escola pública",
              "vagas": 7,
              "candidatos": 15,
              "notaMinima": 2438
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 8,
              "candidatos": 24,
              "notaMinima": 2986
            }
          ]
        },
        {
          "ano": "2019",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 1,
              "notaMinima": 2317
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 11,
              "notaMinima": 2184
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 8,
              "candidatos": 20,
              "notaMinima": 2749
            }
          ]
        },
        {
          "ano": "2020",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 1,
              "notaMinima": 2566
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 4,
              "notaMinima": 2251
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 15,
              "candidatos": 22,
              "notaMinima": 1808
            }
          ]
        },
        {
          "ano": "2021 (Primavera)",
          "tipoCota": [
            {
              "tipo": "Escola pública",
              "vagas": 8,
              "candidatos": 5,
              "notaMinima": 2359
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 7,
              "candidatos": 25,
              "notaMinima": 3829
            }
          ]
        },
        {
          "ano": "2022",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 10,
              "notaMinima": 1740
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": 1468
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 19,
              "notaMinima": 2311
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": 1574
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 6,
              "notaMinima": 2193
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 11,
              "notaMinima": 878
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 4,
              "candidatos": 9,
              "notaMinima": 1832
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 17,
              "notaMinima": 1963
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 1,
              "notaMinima": 2396
            },
            {
              "tipo": "Escola pública",
              "vagas": 4,
              "candidatos": 5,
              "notaMinima": 2187
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": 3249
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 22,
              "notaMinima": 1953
            }
          ]
        }
      ]
    },
    {
      "id": 11,
      "nome": "Ciências Econômicas (Noturno)",
      "instituicao": "UEPG",
      "grupo": "Ciências Econômicas",
      "pagina": "ciencias-economicas.html",
      "modalidade": "Bacharelado - Noturno",
      "salariosAtuais": [
        {
          "cargo": "Economista",
          "salario": 4971,
          "referencia": "Indeed — salário-base médio"
        }
      ],
      "cotas": [
        {
          "ano": "2016",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 1,
              "notaMinima": 2179
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 26,
              "notaMinima": 2484
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 7,
              "candidatos": 49,
              "notaMinima": 2704
            }
          ]
        },
        {
          "ano": "2018",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 2,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 24,
              "notaMinima": 2487
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 8,
              "candidatos": 50,
              "notaMinima": 2987
            }
          ]
        },
        {
          "ano": "2019",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 1,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 24,
              "notaMinima": 2729
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 8,
              "candidatos": 49,
              "notaMinima": 2908
            }
          ]
        },
        {
          "ano": "2020",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 16,
              "notaMinima": 2203
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 15,
              "candidatos": 32,
              "notaMinima": 1731
            }
          ]
        },
        {
          "ano": "2021 (Primavera)",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": 2560
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 18,
              "notaMinima": 3060
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 7,
              "candidatos": 27,
              "notaMinima": 3561
            }
          ]
        },
        {
          "ano": "2022",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 3,
              "notaMinima": 842
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 23,
              "notaMinima": 2258
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": 2187
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 37,
              "notaMinima": 3372
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 3,
              "notaMinima": 2262
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 21,
              "notaMinima": 2080
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 24,
              "notaMinima": 2963
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 4,
              "candidatos": 21,
              "notaMinima": 2288
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 13,
              "notaMinima": 2966
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": 3860
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 2,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 4,
              "candidatos": 28,
              "notaMinima": 2832
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 27,
              "notaMinima": 3901
            }
          ]
        }
      ]
    },
    {
      "id": 12,
      "nome": "Direito (Matutino)",
      "instituicao": "UEPG",
      "grupo": "Direito",
      "pagina": "direito.html",
      "modalidade": "Bacharelado - Matutino",
      "salariosAtuais": [
        {
          "cargo": "Advogado",
          "salario": 3526,
          "referencia": "Indeed — salário-base médio"
        }
      ],
      "cotas": [
        {
          "ano": "2016",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 14,
              "notaMinima": 2219
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 194,
              "notaMinima": 3152
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 15,
              "candidatos": 389,
              "notaMinima": 4252
            }
          ]
        },
        {
          "ano": "2017",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 12,
              "candidatos": 11,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 0,
              "candidatos": 0,
              "notaMinima": 3954
            },
            {
              "tipo": "Escola pública",
              "vagas": 3,
              "candidatos": 133,
              "notaMinima": 3544
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 15,
              "candidatos": 330,
              "notaMinima": 4382
            }
          ]
        },
        {
          "ano": "2018",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 8,
              "notaMinima": 3331
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 104,
              "notaMinima": 3368
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 15,
              "candidatos": 267,
              "notaMinima": 4383
            }
          ]
        },
        {
          "ano": "2019",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 6,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 116,
              "notaMinima": 3508
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 15,
              "candidatos": 245,
              "notaMinima": 4641
            }
          ]
        },
        {
          "ano": "2020",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 6,
              "candidatos": 9,
              "notaMinima": 2330
            },
            {
              "tipo": "Escola pública",
              "vagas": 24,
              "candidatos": 109,
              "notaMinima": 3499
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 30,
              "candidatos": 349,
              "notaMinima": 4526
            }
          ]
        },
        {
          "ano": "2021 (Primavera)",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 9,
              "notaMinima": 3653
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 110,
              "notaMinima": 3801
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 15,
              "candidatos": 367,
              "notaMinima": 4821
            }
          ]
        },
        {
          "ano": "2022",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 3,
              "candidatos": 8,
              "notaMinima": 2243
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 6,
              "candidatos": 6,
              "notaMinima": 2203
            },
            {
              "tipo": "Escola pública",
              "vagas": 24,
              "candidatos": 104,
              "notaMinima": 3083
            },
            {
              "tipo": "PcD",
              "vagas": 3,
              "candidatos": 1,
              "notaMinima": 2729
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 24,
              "candidatos": 249,
              "notaMinima": 4226
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 3,
              "candidatos": 11,
              "notaMinima": 4188
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 6,
              "candidatos": 11,
              "notaMinima": 1996
            },
            {
              "tipo": "Escola pública",
              "vagas": 24,
              "candidatos": 104,
              "notaMinima": 3446
            },
            {
              "tipo": "PcD",
              "vagas": 3,
              "candidatos": 3,
              "notaMinima": 2209
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 24,
              "candidatos": 252,
              "notaMinima": 4797
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 3,
              "candidatos": 10,
              "notaMinima": 4010
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 6,
              "candidatos": 8,
              "notaMinima": 2275
            },
            {
              "tipo": "Escola pública",
              "vagas": 8,
              "candidatos": 91,
              "notaMinima": 4049
            },
            {
              "tipo": "PcD",
              "vagas": 3,
              "candidatos": 6,
              "notaMinima": 3090
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 24,
              "candidatos": 191,
              "notaMinima": 4787
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 3,
              "candidatos": 12,
              "notaMinima": 3564
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 6,
              "candidatos": 16,
              "notaMinima": 3229
            },
            {
              "tipo": "Escola pública",
              "vagas": 8,
              "candidatos": 97,
              "notaMinima": 3997
            },
            {
              "tipo": "PcD",
              "vagas": 3,
              "candidatos": 6,
              "notaMinima": 3457
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 24,
              "candidatos": 220,
              "notaMinima": 4988
            }
          ]
        }
      ]
    },
    {
      "id": 13,
      "nome": "Direito (Noturno)",
      "instituicao": "UEPG",
      "grupo": "Direito",
      "pagina": "direito.html",
      "modalidade": "Bacharelado - Noturno",
      "salariosAtuais": [
        {
          "cargo": "Advogado",
          "salario": 3526,
          "referencia": "Indeed — salário-base médio"
        }
      ],
      "cotas": [
        {
          "ano": "2016",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 19,
              "notaMinima": 2635
            },
            {
              "tipo": "Escola pública",
              "vagas": 10,
              "candidatos": 228,
              "notaMinima": 3139
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 13,
              "candidatos": 434,
              "notaMinima": 4004
            }
          ]
        },
        {
          "ano": "2017",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 10,
              "candidatos": 19,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 0,
              "candidatos": 0,
              "notaMinima": 3220
            },
            {
              "tipo": "Escola pública",
              "vagas": 3,
              "candidatos": 208,
              "notaMinima": 3746
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 13,
              "candidatos": 388,
              "notaMinima": 4266
            }
          ]
        },
        {
          "ano": "2018",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 15,
              "notaMinima": 2869
            },
            {
              "tipo": "Escola pública",
              "vagas": 10,
              "candidatos": 210,
              "notaMinima": 3635
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 13,
              "candidatos": 299,
              "notaMinima": 4534
            }
          ]
        },
        {
          "ano": "2019",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 9,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 11,
              "candidatos": 173,
              "notaMinima": 3617
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 13,
              "candidatos": 284,
              "notaMinima": 4334
            }
          ]
        },
        {
          "ano": "2020",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 5,
              "candidatos": 7,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 21,
              "candidatos": 189,
              "notaMinima": 3563
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 26,
              "candidatos": 273,
              "notaMinima": 4373
            }
          ]
        },
        {
          "ano": "2021 (Primavera)",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 12,
              "notaMinima": 3163
            },
            {
              "tipo": "Escola pública",
              "vagas": 10,
              "candidatos": 133,
              "notaMinima": 3861
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 13,
              "candidatos": 323,
              "notaMinima": 4700
            }
          ]
        },
        {
          "ano": "2022",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 3,
              "candidatos": 9,
              "notaMinima": 2966
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 5,
              "candidatos": 13,
              "notaMinima": 2187
            },
            {
              "tipo": "Escola pública",
              "vagas": 21,
              "candidatos": 143,
              "notaMinima": 3002
            },
            {
              "tipo": "PcD",
              "vagas": 3,
              "candidatos": 2,
              "notaMinima": 2457
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 20,
              "candidatos": 254,
              "notaMinima": 4422
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 3,
              "candidatos": 10,
              "notaMinima": 2543
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 5,
              "candidatos": 19,
              "notaMinima": 2316
            },
            {
              "tipo": "Escola pública",
              "vagas": 21,
              "candidatos": 169,
              "notaMinima": 3663
            },
            {
              "tipo": "PcD",
              "vagas": 3,
              "candidatos": 3,
              "notaMinima": 3250
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 20,
              "candidatos": 149,
              "notaMinima": 4361
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 3,
              "candidatos": 8,
              "notaMinima": 3549
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 5,
              "candidatos": 18,
              "notaMinima": 3401
            },
            {
              "tipo": "Escola pública",
              "vagas": 7,
              "candidatos": 123,
              "notaMinima": 3829
            },
            {
              "tipo": "PcD",
              "vagas": 3,
              "candidatos": 3,
              "notaMinima": 2809
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 20,
              "candidatos": 210,
              "notaMinima": 4669
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 3,
              "candidatos": 13,
              "notaMinima": 3740
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 5,
              "candidatos": 18,
              "notaMinima": 3936
            },
            {
              "tipo": "Escola pública",
              "vagas": 7,
              "candidatos": 149,
              "notaMinima": 4238
            },
            {
              "tipo": "PcD",
              "vagas": 3,
              "candidatos": 6,
              "notaMinima": 3113
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 20,
              "candidatos": 225,
              "notaMinima": 4920
            }
          ]
        }
      ]
    },
    {
      "id": 14,
      "nome": "Física - bacharelado",
      "instituicao": "UEPG",
      "grupo": "Física",
      "pagina": "fisica.html",
      "modalidade": "Bacharelado",
      "salariosAtuais": [
        {
          "cargo": "Físico",
          "salario": null,
          "referencia": "Indeed — salário-base médio"
        }
      ],
      "cotas": [
        {
          "ano": "2016",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 2,
              "notaMinima": 2969
            },
            {
              "tipo": "Escola pública",
              "vagas": 4,
              "candidatos": 10,
              "notaMinima": 2334
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 5,
              "candidatos": 15,
              "notaMinima": 2685
            }
          ]
        },
        {
          "ano": "2018",
          "tipoCota": [
            {
              "tipo": "Escola pública",
              "vagas": 5,
              "candidatos": 7,
              "notaMinima": 2359
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 5,
              "candidatos": 23,
              "notaMinima": 3258
            }
          ]
        },
        {
          "ano": "2019",
          "tipoCota": [
            {
              "tipo": "Escola pública",
              "vagas": 5,
              "candidatos": 8,
              "notaMinima": 2419
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 5,
              "candidatos": 10,
              "notaMinima": 2942
            }
          ]
        },
        {
          "ano": "2020",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 9,
              "candidatos": 5,
              "notaMinima": 2493
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 19,
              "notaMinima": 2273
            }
          ]
        },
        {
          "ano": "2021 (Primavera)",
          "tipoCota": [
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 8,
              "notaMinima": 1565
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 6,
              "candidatos": 10,
              "notaMinima": 2857
            }
          ]
        },
        {
          "ano": "2022",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 1,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 9,
              "candidatos": 3,
              "notaMinima": 2522
            },
            {
              "tipo": "PcD",
              "vagas": 1,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 13,
              "notaMinima": 2168
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 1,
              "candidatos": 1,
              "notaMinima": 3303
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 9,
              "candidatos": 7,
              "notaMinima": 2384
            },
            {
              "tipo": "PcD",
              "vagas": 1,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 10,
              "notaMinima": 1886
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 1,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": 2202
            },
            {
              "tipo": "Escola pública",
              "vagas": 3,
              "candidatos": 2,
              "notaMinima": 2108
            },
            {
              "tipo": "PcD",
              "vagas": 1,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 5,
              "notaMinima": 1787
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 1,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": 2716
            },
            {
              "tipo": "Escola pública",
              "vagas": 3,
              "candidatos": 4,
              "notaMinima": 3071
            },
            {
              "tipo": "PcD",
              "vagas": 1,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 12,
              "notaMinima": 2546
            }
          ]
        }
      ]
    },
    {
      "id": 15,
      "nome": "Física - licenciatura",
      "instituicao": "UEPG",
      "grupo": "Física",
      "pagina": "fisica.html",
      "modalidade": "Licenciatura",
      "salariosAtuais": [
        {
          "cargo": "Professor de Física",
          "salario": 3101,
          "referencia": "Indeed — salário-base médio"
        }
      ],
      "cotas": [
        {
          "ano": "2016",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 2,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 4,
              "candidatos": 25,
              "notaMinima": 2327
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 5,
              "candidatos": 27,
              "notaMinima": 2721
            }
          ]
        },
        {
          "ano": "2018",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 1,
              "notaMinima": 1935
            },
            {
              "tipo": "Escola pública",
              "vagas": 4,
              "candidatos": 7,
              "notaMinima": 2345
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 5,
              "candidatos": 17,
              "notaMinima": 2756
            }
          ]
        },
        {
          "ano": "2019",
          "tipoCota": [
            {
              "tipo": "Escola pública",
              "vagas": 5,
              "candidatos": 10,
              "notaMinima": 2310
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 5,
              "candidatos": 17,
              "notaMinima": 3185
            }
          ]
        },
        {
          "ano": "2020",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": 2292
            },
            {
              "tipo": "Escola pública",
              "vagas": 9,
              "candidatos": 6,
              "notaMinima": 2517
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 12,
              "notaMinima": 2366
            }
          ]
        },
        {
          "ano": "2021 (Primavera)",
          "tipoCota": [
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 7,
              "notaMinima": 2582
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 6,
              "candidatos": 12,
              "notaMinima": 2795
            }
          ]
        },
        {
          "ano": "2022",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 1,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 9,
              "candidatos": 7,
              "notaMinima": 1926
            },
            {
              "tipo": "PcD",
              "vagas": 1,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 4,
              "notaMinima": 1926
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 1,
              "candidatos": 2,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 2,
              "notaMinima": 3014
            },
            {
              "tipo": "Escola pública",
              "vagas": 9,
              "candidatos": 17,
              "notaMinima": 1141
            },
            {
              "tipo": "PcD",
              "vagas": 1,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 22,
              "notaMinima": 2886
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 1,
              "candidatos": 2,
              "notaMinima": 2366
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 2,
              "notaMinima": 2305
            },
            {
              "tipo": "Escola pública",
              "vagas": 3,
              "candidatos": 30,
              "notaMinima": 2725
            },
            {
              "tipo": "PcD",
              "vagas": 1,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 24,
              "notaMinima": 3611
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 1,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 3,
              "candidatos": 10,
              "notaMinima": 2085
            },
            {
              "tipo": "PcD",
              "vagas": 1,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 11,
              "notaMinima": 2865
            }
          ]
        }
      ]
    },
    {
      "id": 16,
      "nome": "Educação Física - bacharelado",
      "instituicao": "UEPG",
      "grupo": "Educação Física",
      "pagina": "educacao-fisica.html",
      "modalidade": "Bacharelado",
      "salariosAtuais": [
        {
          "cargo": "Profissional de Educação Física / Personal Trainer",
          "salario": 3538,
          "referencia": "Indeed — salário-base médio"
        }
      ],
      "cotas": [
        {
          "ano": "2016",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 4,
              "notaMinima": 2006
            },
            {
              "tipo": "Escola pública",
              "vagas": 7,
              "candidatos": 96,
              "notaMinima": 2469
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 118,
              "notaMinima": 2633
            }
          ]
        },
        {
          "ano": "2018",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 3,
              "notaMinima": 2102
            },
            {
              "tipo": "Escola pública",
              "vagas": 7,
              "candidatos": 60,
              "notaMinima": 2323
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 95,
              "notaMinima": 2891
            }
          ]
        },
        {
          "ano": "2019",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 5,
              "notaMinima": 2258
            },
            {
              "tipo": "Escola pública",
              "vagas": 7,
              "candidatos": 44,
              "notaMinima": 2192
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 109,
              "notaMinima": 3045
            }
          ]
        },
        {
          "ano": "2020",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 4,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 15,
              "candidatos": 45,
              "notaMinima": 2101
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 18,
              "candidatos": 90,
              "notaMinima": 2680
            }
          ]
        },
        {
          "ano": "2021 (Primavera)",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 3,
              "notaMinima": 1567
            },
            {
              "tipo": "Escola pública",
              "vagas": 8,
              "candidatos": 39,
              "notaMinima": 2709
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 62,
              "notaMinima": 2907
            }
          ]
        },
        {
          "ano": "2022",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 4,
              "notaMinima": 2936
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 4,
              "candidatos": 7,
              "notaMinima": 1927
            },
            {
              "tipo": "Escola pública",
              "vagas": 15,
              "candidatos": 65,
              "notaMinima": 2438
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 3,
              "notaMinima": 1666
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 14,
              "candidatos": 72,
              "notaMinima": 3009
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 2,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 4,
              "candidatos": 5,
              "notaMinima": 2446
            },
            {
              "tipo": "Escola pública",
              "vagas": 15,
              "candidatos": 45,
              "notaMinima": 2367
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 2,
              "notaMinima": 1243
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 14,
              "candidatos": 76,
              "notaMinima": 3247
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 5,
              "candidatos": 9,
              "notaMinima": 1976
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 68,
              "notaMinima": 2869
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 18,
              "candidatos": 85,
              "notaMinima": 3278
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 6,
              "notaMinima": 2288
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 5,
              "candidatos": 9,
              "notaMinima": 2215
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 75,
              "notaMinima": 2934
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 5,
              "notaMinima": 2267
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 18,
              "candidatos": 84,
              "notaMinima": 3554
            }
          ]
        }
      ]
    },
    {
      "id": 17,
      "nome": "Educação Física - licenciatura",
      "instituicao": "UEPG",
      "grupo": "Educação Física",
      "pagina": "educacao-fisica.html",
      "modalidade": "Licenciatura",
      "salariosAtuais": [
        {
          "cargo": "Professor de Educação Física",
          "salario": 2666,
          "referencia": "Indeed — salário-base médio"
        }
      ],
      "cotas": [
        {
          "ano": "2016",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 20,
              "notaMinima": 2154
            },
            {
              "tipo": "Escola pública",
              "vagas": 7,
              "candidatos": 190,
              "notaMinima": 2393
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 134,
              "notaMinima": 2386
            }
          ]
        },
        {
          "ano": "2018",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 16,
              "notaMinima": 2173
            },
            {
              "tipo": "Escola pública",
              "vagas": 7,
              "candidatos": 114,
              "notaMinima": 2615
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 103,
              "notaMinima": 2714
            }
          ]
        },
        {
          "ano": "2019",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 8,
              "notaMinima": 1986
            },
            {
              "tipo": "Escola pública",
              "vagas": 7,
              "candidatos": 120,
              "notaMinima": 2684
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 132,
              "notaMinima": 3026
            }
          ]
        },
        {
          "ano": "2020",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 4,
              "candidatos": 5,
              "notaMinima": 1740
            },
            {
              "tipo": "Escola pública",
              "vagas": 15,
              "candidatos": 70,
              "notaMinima": 2233
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 18,
              "candidatos": 76,
              "notaMinima": 2315
            }
          ]
        },
        {
          "ano": "2021 (Primavera)",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 5,
              "notaMinima": 2034
            },
            {
              "tipo": "Escola pública",
              "vagas": 8,
              "candidatos": 79,
              "notaMinima": 2563
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 63,
              "notaMinima": 2662
            }
          ]
        },
        {
          "ano": "2022",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": 2445
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 4,
              "candidatos": 9,
              "notaMinima": 1894
            },
            {
              "tipo": "Escola pública",
              "vagas": 15,
              "candidatos": 90,
              "notaMinima": 2375
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 14,
              "candidatos": 72,
              "notaMinima": 2669
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 15,
              "notaMinima": 2051
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 4,
              "candidatos": 46,
              "notaMinima": 2297
            },
            {
              "tipo": "Escola pública",
              "vagas": 15,
              "candidatos": 387,
              "notaMinima": 2928
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 3,
              "notaMinima": 1576
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 14,
              "candidatos": 226,
              "notaMinima": 3151
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 18,
              "notaMinima": 2262
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 5,
              "candidatos": 36,
              "notaMinima": 2587
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 231,
              "notaMinima": 2822
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 5,
              "notaMinima": 2549
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 18,
              "candidatos": 152,
              "notaMinima": 3097
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 17,
              "notaMinima": 2636
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 5,
              "candidatos": 30,
              "notaMinima": 2602
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 218,
              "notaMinima": 3006
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 6,
              "notaMinima": 2973
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 18,
              "candidatos": 131,
              "notaMinima": 3225
            }
          ]
        }
      ]
    },
    {
      "id": 18,
      "nome": "Enfermagem",
      "instituicao": "UEPG",
      "grupo": "Enfermagem",
      "pagina": "enfermagem.html",
      "modalidade": "Bacharelado",
      "salariosAtuais": [
        {
          "cargo": "Enfermeiro",
          "salario": 4121,
          "referencia": "Indeed — salário-base médio"
        }
      ],
      "cotas": [
        {
          "ano": "2016",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 7,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 109,
              "notaMinima": 2611
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 7,
              "candidatos": 133,
              "notaMinima": 3584
            }
          ]
        },
        {
          "ano": "2017",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 6,
              "candidatos": 4,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 0,
              "candidatos": 0,
              "notaMinima": 2457
            },
            {
              "tipo": "Escola pública",
              "vagas": 2,
              "candidatos": 112,
              "notaMinima": 2925
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 7,
              "candidatos": 122,
              "notaMinima": 3142
            }
          ]
        },
        {
          "ano": "2018",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 3,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 110,
              "notaMinima": 3052
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 8,
              "candidatos": 110,
              "notaMinima": 3485
            }
          ]
        },
        {
          "ano": "2019",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 10,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 131,
              "notaMinima": 2998
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 8,
              "candidatos": 160,
              "notaMinima": 3803
            }
          ]
        },
        {
          "ano": "2020",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 10,
              "notaMinima": 1919
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 78,
              "notaMinima": 2590
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 15,
              "candidatos": 131,
              "notaMinima": 3059
            }
          ]
        },
        {
          "ano": "2021 (Primavera)",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 7,
              "notaMinima": 2331
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 105,
              "notaMinima": 3204
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 7,
              "candidatos": 156,
              "notaMinima": 3739
            }
          ]
        },
        {
          "ano": "2022",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 6,
              "notaMinima": 1381
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 12,
              "notaMinima": 2146
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 90,
              "notaMinima": 2762
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 85,
              "notaMinima": 3304
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 5,
              "notaMinima": 1878
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 6,
              "notaMinima": 2184
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 81,
              "notaMinima": 2692
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 67,
              "notaMinima": 3426
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 8,
              "notaMinima": 2722
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 4,
              "candidatos": 6,
              "notaMinima": 2661
            },
            {
              "tipo": "Escola pública",
              "vagas": 5,
              "candidatos": 82,
              "notaMinima": 3282
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 2,
              "notaMinima": 1316
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 14,
              "candidatos": 68,
              "notaMinima": 3414
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 3,
              "notaMinima": 2988
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 4,
              "candidatos": 7,
              "notaMinima": 2348
            },
            {
              "tipo": "Escola pública",
              "vagas": 5,
              "candidatos": 62,
              "notaMinima": 3213
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": 3433
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 14,
              "candidatos": 54,
              "notaMinima": 3430
            }
          ]
        }
      ]
    },
    {
      "id": 19,
      "nome": "Engenharia Civil",
      "instituicao": "UEPG",
      "grupo": "Engenharia Civil",
      "pagina": "engenharia-civil.html",
      "modalidade": "Bacharelado",
      "salariosAtuais": [
        {
          "cargo": "Engenheiro Civil",
          "salario": 5959,
          "referencia": "Indeed — salário-base médio"
        }
      ],
      "cotas": [
        {
          "ano": "2016",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 11,
              "notaMinima": 2830
            },
            {
              "tipo": "Escola pública",
              "vagas": 7,
              "candidatos": 152,
              "notaMinima": 3080
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 280,
              "notaMinima": 4191
            }
          ]
        },
        {
          "ano": "2017",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 7,
              "candidatos": 11,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 0,
              "candidatos": 0,
              "notaMinima": 2858
            },
            {
              "tipo": "Escola pública",
              "vagas": 2,
              "candidatos": 111,
              "notaMinima": 3306
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 181,
              "notaMinima": 4305
            }
          ]
        },
        {
          "ano": "2018",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 3,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 7,
              "candidatos": 91,
              "notaMinima": 2903
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 153,
              "notaMinima": 4282
            }
          ]
        },
        {
          "ano": "2019",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 3,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 7,
              "candidatos": 68,
              "notaMinima": 2983
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 137,
              "notaMinima": 4113
            }
          ]
        },
        {
          "ano": "2020",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 4,
              "candidatos": 2,
              "notaMinima": 2825
            },
            {
              "tipo": "Escola pública",
              "vagas": 15,
              "candidatos": 87,
              "notaMinima": 3001
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 18,
              "candidatos": 178,
              "notaMinima": 3717
            }
          ]
        },
        {
          "ano": "2021 (Primavera)",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 2,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 8,
              "candidatos": 77,
              "notaMinima": 3055
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 151,
              "notaMinima": 4341
            }
          ]
        },
        {
          "ano": "2022",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 4,
              "candidatos": 3,
              "notaMinima": 1492
            },
            {
              "tipo": "Escola pública",
              "vagas": 15,
              "candidatos": 45,
              "notaMinima": 2346
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 14,
              "candidatos": 83,
              "notaMinima": 3888
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": 2194
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 4,
              "candidatos": 3,
              "notaMinima": 1866
            },
            {
              "tipo": "Escola pública",
              "vagas": 15,
              "candidatos": 34,
              "notaMinima": 2545
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 14,
              "candidatos": 60,
              "notaMinima": 3761
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 4,
              "notaMinima": 2396
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 4,
              "candidatos": 4,
              "notaMinima": 1735
            },
            {
              "tipo": "Escola pública",
              "vagas": 5,
              "candidatos": 33,
              "notaMinima": 3329
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 17,
              "candidatos": 78,
              "notaMinima": 4035
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 4,
              "notaMinima": 2485
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 4,
              "candidatos": 3,
              "notaMinima": 2169
            },
            {
              "tipo": "Escola pública",
              "vagas": 5,
              "candidatos": 26,
              "notaMinima": 3206
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 2,
              "notaMinima": 2694
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 17,
              "candidatos": 48,
              "notaMinima": 4000
            }
          ]
        }
      ]
    },
    {
      "id": 20,
      "nome": "Engenharia de Alimentos",
      "instituicao": "UEPG",
      "grupo": "Engenharia de Alimentos",
      "pagina": "engenharia-de-alimentos.html",
      "modalidade": "Bacharelado",
      "salariosAtuais": [
        {
          "cargo": "Engenheiro de Alimentos",
          "salario": 3453,
          "referencia": "Indeed — salário-base médio"
        }
      ],
      "cotas": [
        {
          "ano": "2016",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 4,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 35,
              "notaMinima": 2249
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 7,
              "candidatos": 51,
              "notaMinima": 2883
            }
          ]
        },
        {
          "ano": "2018",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 2,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 27,
              "notaMinima": 2349
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 8,
              "candidatos": 38,
              "notaMinima": 2900
            }
          ]
        },
        {
          "ano": "2019",
          "tipoCota": [
            {
              "tipo": "Escola pública",
              "vagas": 7,
              "candidatos": 15,
              "notaMinima": 2400
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 8,
              "candidatos": 38,
              "notaMinima": 2816
            }
          ]
        },
        {
          "ano": "2020",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 1,
              "notaMinima": 1907
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 11,
              "notaMinima": 2155
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 15,
              "candidatos": 35,
              "notaMinima": 2382
            }
          ]
        },
        {
          "ano": "2021 (Primavera)",
          "tipoCota": [
            {
              "tipo": "Escola pública",
              "vagas": 8,
              "candidatos": 13,
              "notaMinima": 2051
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 7,
              "candidatos": 27,
              "notaMinima": 3239
            }
          ]
        },
        {
          "ano": "2022",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 1,
              "notaMinima": 1694
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 11,
              "notaMinima": 1859
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 23,
              "notaMinima": 2279
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": 3353
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 15,
              "notaMinima": 1611
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 21,
              "notaMinima": 2885
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 4,
              "candidatos": 11,
              "notaMinima": 1840
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 14,
              "notaMinima": 2148
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 2,
              "notaMinima": 2714
            },
            {
              "tipo": "Escola pública",
              "vagas": 4,
              "candidatos": 8,
              "notaMinima": 2354
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 12,
              "notaMinima": 2192
            }
          ]
        }
      ]
    },
    {
      "id": 21,
      "nome": "Engenharia de Computação",
      "instituicao": "UEPG",
      "grupo": "Engenharia de Computação",
      "pagina": "engenharia-de-computacao.html",
      "modalidade": "Bacharelado",
      "salariosAtuais": [
        {
          "cargo": "Engenheiro de Computação",
          "salario": 7605,
          "referencia": "Indeed — salário-base médio"
        }
      ],
      "cotas": [
        {
          "ano": "2016",
          "tipoCota": [
            {
              "tipo": "Escola pública",
              "vagas": 8,
              "candidatos": 71,
              "notaMinima": 2657
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 8,
              "candidatos": 113,
              "notaMinima": 3345
            }
          ]
        },
        {
          "ano": "2017",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 9,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 8,
              "candidatos": 42,
              "notaMinima": 2681
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 0,
              "candidatos": 103,
              "notaMinima": 3818
            }
          ]
        },
        {
          "ano": "2018",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 2,
              "notaMinima": 3198
            },
            {
              "tipo": "Escola pública",
              "vagas": 7,
              "candidatos": 43,
              "notaMinima": 2898
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 86,
              "notaMinima": 3539
            }
          ]
        },
        {
          "ano": "2019",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 3,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 7,
              "candidatos": 38,
              "notaMinima": 2975
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 97,
              "notaMinima": 3886
            }
          ]
        },
        {
          "ano": "2020",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 2,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 14,
              "candidatos": 53,
              "notaMinima": 2704
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 17,
              "candidatos": 150,
              "notaMinima": 3424
            }
          ]
        },
        {
          "ano": "2021 (Primavera)",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 7,
              "candidatos": 45,
              "notaMinima": 3134
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 8,
              "candidatos": 160,
              "notaMinima": 4226
            }
          ]
        },
        {
          "ano": "2022",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 3,
              "notaMinima": 2474
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 1,
              "notaMinima": 4373
            },
            {
              "tipo": "Escola pública",
              "vagas": 14,
              "candidatos": 32,
              "notaMinima": 2499
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 13,
              "candidatos": 130,
              "notaMinima": 4052
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 3,
              "notaMinima": 3688
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 4,
              "notaMinima": 2363
            },
            {
              "tipo": "Escola pública",
              "vagas": 14,
              "candidatos": 28,
              "notaMinima": 2468
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 2,
              "notaMinima": 2295
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 13,
              "candidatos": 99,
              "notaMinima": 4097
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 4,
              "notaMinima": 2042
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 4,
              "candidatos": 3,
              "notaMinima": 2341
            },
            {
              "tipo": "Escola pública",
              "vagas": 5,
              "candidatos": 48,
              "notaMinima": 3190
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": 4278
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 14,
              "candidatos": 80,
              "notaMinima": 4060
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 5,
              "notaMinima": 2261
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 4,
              "candidatos": 3,
              "notaMinima": 2259
            },
            {
              "tipo": "Escola pública",
              "vagas": 5,
              "candidatos": 34,
              "notaMinima": 3289
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 2,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 14,
              "candidatos": 81,
              "notaMinima": 4040
            }
          ]
        }
      ]
    },
    {
      "id": 22,
      "nome": "Engenharia de Materiais",
      "instituicao": "UEPG",
      "grupo": "Engenharia de Materiais",
      "pagina": "engenharia-de-materiais.html",
      "modalidade": "Bacharelado",
      "salariosAtuais": [
        {
          "cargo": "Engenheiro de Materiais",
          "salario": 3460,
          "referencia": "Indeed — salário-base médio"
        }
      ],
      "cotas": [
        {
          "ano": "2016",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 3,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 7,
              "candidatos": 29,
              "notaMinima": 2481
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 88,
              "notaMinima": 3427
            }
          ]
        },
        {
          "ano": "2018",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 1,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 8,
              "candidatos": 13,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 59,
              "notaMinima": 3075
            }
          ]
        },
        {
          "ano": "2019",
          "tipoCota": [
            {
              "tipo": "Escola pública",
              "vagas": 9,
              "candidatos": 19,
              "notaMinima": 2345
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 46,
              "notaMinima": 3378
            }
          ]
        },
        {
          "ano": "2020",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 4,
              "candidatos": 1,
              "notaMinima": 2158
            },
            {
              "tipo": "Escola pública",
              "vagas": 15,
              "candidatos": 11,
              "notaMinima": 1664
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 18,
              "candidatos": 44,
              "notaMinima": 2232
            }
          ]
        },
        {
          "ano": "2021 (Primavera)",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": 2196
            },
            {
              "tipo": "Escola pública",
              "vagas": 8,
              "candidatos": 14,
              "notaMinima": 2425
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 32,
              "notaMinima": 3498
            }
          ]
        },
        {
          "ano": "2022",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 4,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 15,
              "candidatos": 9,
              "notaMinima": 1132
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 14,
              "candidatos": 26,
              "notaMinima": 1642
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 4,
              "candidatos": 1,
              "notaMinima": 2518
            },
            {
              "tipo": "Escola pública",
              "vagas": 15,
              "candidatos": 6,
              "notaMinima": 2116
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 14,
              "candidatos": 25,
              "notaMinima": 2116
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 4,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 5,
              "candidatos": 7,
              "notaMinima": 2079
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 14,
              "candidatos": 20,
              "notaMinima": 1931
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": 3324
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 4,
              "candidatos": 2,
              "notaMinima": 3106
            },
            {
              "tipo": "Escola pública",
              "vagas": 5,
              "candidatos": 9,
              "notaMinima": 1979
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 14,
              "candidatos": 23,
              "notaMinima": 2676
            }
          ]
        }
      ]
    },
    {
      "id": 23,
      "nome": "Engenharia de Software",
      "instituicao": "UEPG",
      "grupo": "Engenharia de Software",
      "pagina": "engenharia-de-software.html",
      "modalidade": "Bacharelado",
      "salariosAtuais": [
        {
          "cargo": "Engenheiro de Software",
          "salario": 10805,
          "referencia": "Indeed — salário-base médio"
        }
      ],
      "cotas": [
        {
          "ano": "2016",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 3,
              "notaMinima": 2331
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 86,
              "notaMinima": 2700
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 7,
              "candidatos": 118,
              "notaMinima": 3158
            }
          ]
        },
        {
          "ano": "2017",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 6,
              "candidatos": 5,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 2,
              "candidatos": 73,
              "notaMinima": 2693
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 7,
              "candidatos": 103,
              "notaMinima": 3539
            }
          ]
        },
        {
          "ano": "2018",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 5,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 55,
              "notaMinima": 2466
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 15,
              "candidatos": 110,
              "notaMinima": 3172
            }
          ]
        },
        {
          "ano": "2019",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 4,
              "notaMinima": 2809
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 88,
              "notaMinima": 3007
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 8,
              "candidatos": 126,
              "notaMinima": 3409
            }
          ]
        },
        {
          "ano": "2020",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 3,
              "notaMinima": 1942
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 71,
              "notaMinima": 2940
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 15,
              "candidatos": 150,
              "notaMinima": 3437
            }
          ]
        },
        {
          "ano": "2021 (Primavera)",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 4,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 89,
              "notaMinima": 3262
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 7,
              "candidatos": 180,
              "notaMinima": 4193
            }
          ]
        },
        {
          "ano": "2022",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 4,
              "notaMinima": 2800
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 10,
              "notaMinima": 2947
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 173,
              "notaMinima": 3345
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 2,
              "notaMinima": 2212
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 222,
              "notaMinima": 4368
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 11,
              "notaMinima": 3240
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 9,
              "notaMinima": 2525
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 151,
              "notaMinima": 3537
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 4,
              "notaMinima": 2449
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 171,
              "notaMinima": 4457
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 15,
              "notaMinima": 3730
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 11,
              "notaMinima": 3486
            },
            {
              "tipo": "Escola pública",
              "vagas": 4,
              "candidatos": 160,
              "notaMinima": 3951
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 4,
              "notaMinima": 1916
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 13,
              "candidatos": 184,
              "notaMinima": 4692
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 16,
              "notaMinima": 4015
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 16,
              "notaMinima": 2899
            },
            {
              "tipo": "Escola pública",
              "vagas": 4,
              "candidatos": 156,
              "notaMinima": 3952
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 11,
              "notaMinima": 3077
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 13,
              "candidatos": 176,
              "notaMinima": 4706
            }
          ]
        }
      ]
    },
    {
      "id": 24,
      "nome": "Farmácia",
      "instituicao": "UEPG",
      "grupo": "Farmácia",
      "pagina": "farmacia.html",
      "modalidade": "Bacharelado",
      "salariosAtuais": [
        {
          "cargo": "Farmacêutico",
          "salario": 4286,
          "referencia": "Indeed — salário-base médio"
        }
      ],
      "cotas": [
        {
          "ano": "2016",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 2,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 62,
              "notaMinima": 2242
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 8,
              "candidatos": 117,
              "notaMinima": 3527
            }
          ]
        },
        {
          "ano": "2018",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 2,
              "notaMinima": 2887
            },
            {
              "tipo": "Escola pública",
              "vagas": 7,
              "candidatos": 53,
              "notaMinima": 2865
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 95,
              "notaMinima": 3657
            }
          ]
        },
        {
          "ano": "2019",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 1,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 7,
              "candidatos": 54,
              "notaMinima": 2654
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 101,
              "notaMinima": 3506
            }
          ]
        },
        {
          "ano": "2020",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 3,
              "notaMinima": 2126
            },
            {
              "tipo": "Escola pública",
              "vagas": 14,
              "candidatos": 67,
              "notaMinima": 2714
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 17,
              "candidatos": 125,
              "notaMinima": 3132
            }
          ]
        },
        {
          "ano": "2021 (Primavera)",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 2,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 7,
              "candidatos": 58,
              "notaMinima": 3201
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 8,
              "candidatos": 107,
              "notaMinima": 3997
            }
          ]
        },
        {
          "ano": "2022",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": 4492
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 1,
              "notaMinima": 2103
            },
            {
              "tipo": "Escola pública",
              "vagas": 14,
              "candidatos": 57,
              "notaMinima": 2508
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": 1969
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 13,
              "candidatos": 76,
              "notaMinima": 3488
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 1,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 14,
              "candidatos": 48,
              "notaMinima": 2793
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 13,
              "candidatos": 79,
              "notaMinima": 4280
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 2,
              "notaMinima": 3024
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 4,
              "candidatos": 3,
              "notaMinima": 1620
            },
            {
              "tipo": "Escola pública",
              "vagas": 5,
              "candidatos": 69,
              "notaMinima": 2961
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 14,
              "candidatos": 73,
              "notaMinima": 3764
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 2,
              "notaMinima": 2482
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 4,
              "candidatos": 4,
              "notaMinima": 1967
            },
            {
              "tipo": "Escola pública",
              "vagas": 5,
              "candidatos": 55,
              "notaMinima": 3393
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 3,
              "notaMinima": 2627
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 14,
              "candidatos": 77,
              "notaMinima": 4255
            }
          ]
        }
      ]
    },
    {
      "id": 25,
      "nome": "Geografia - bacharelado",
      "instituicao": "UEPG",
      "grupo": "Geografia",
      "pagina": "geografia.html",
      "modalidade": "Bacharelado",
      "salariosAtuais": [
        {
          "cargo": "Geógrafo",
          "salario": 3387,
          "referencia": "Indeed — salário-base médio"
        }
      ],
      "cotas": [
        {
          "ano": "2016",
          "tipoCota": [
            {
              "tipo": "Escola pública",
              "vagas": 7,
              "candidatos": 9,
              "notaMinima": 1472
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 7,
              "candidatos": 22,
              "notaMinima": 2108
            }
          ]
        },
        {
          "ano": "2018",
          "tipoCota": [
            {
              "tipo": "Escola pública",
              "vagas": 7,
              "candidatos": 6,
              "notaMinima": 1757
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 8,
              "candidatos": 16,
              "notaMinima": 2245
            }
          ]
        },
        {
          "ano": "2019",
          "tipoCota": [
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 6,
              "notaMinima": 1896
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 13,
              "notaMinima": 1746
            }
          ]
        },
        {
          "ano": "2020",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 2,
              "notaMinima": 2232
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 15,
              "candidatos": 5,
              "notaMinima": 1891
            }
          ]
        },
        {
          "ano": "2021 (Primavera)",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": 2350
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 11,
              "notaMinima": 2577
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 7,
              "candidatos": 8,
              "notaMinima": 2480
            }
          ]
        },
        {
          "ano": "2022",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 1,
              "notaMinima": 2161
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 3,
              "notaMinima": 1878
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 9,
              "notaMinima": 1337
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 2,
              "notaMinima": 4977
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 10,
              "notaMinima": 2025
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 7,
              "notaMinima": 2025
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 4,
              "candidatos": 2,
              "notaMinima": 2670
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 1,
              "notaMinima": 2946
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 4,
              "candidatos": 3,
              "notaMinima": 2381
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 5,
              "notaMinima": 2677
            }
          ]
        }
      ]
    },
    {
      "id": 26,
      "nome": "Geografia - licenciatura",
      "instituicao": "UEPG",
      "grupo": "Geografia",
      "pagina": "geografia.html",
      "modalidade": "Licenciatura",
      "salariosAtuais": [
        {
          "cargo": "Professor de Geografia",
          "salario": 2414,
          "referencia": "Indeed — salário-base médio"
        }
      ],
      "cotas": [
        {
          "ano": "2016",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 3,
              "notaMinima": 1937
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 45,
              "notaMinima": 2679
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 8,
              "candidatos": 37,
              "notaMinima": 1795
            }
          ]
        },
        {
          "ano": "2018",
          "tipoCota": [
            {
              "tipo": "Escola pública",
              "vagas": 7,
              "candidatos": 25,
              "notaMinima": 2349
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 8,
              "candidatos": 30,
              "notaMinima": 2486
            }
          ]
        },
        {
          "ano": "2019",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 1,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 15,
              "notaMinima": 2284
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 8,
              "candidatos": 17,
              "notaMinima": 2278
            }
          ]
        },
        {
          "ano": "2020",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 1,
              "notaMinima": 3138
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 7,
              "notaMinima": 2164
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 15,
              "candidatos": 11,
              "notaMinima": 2433
            }
          ]
        },
        {
          "ano": "2021 (Primavera)",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": 2795
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 11,
              "notaMinima": 2505
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 7,
              "candidatos": 11,
              "notaMinima": 2197
            }
          ]
        },
        {
          "ano": "2022",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 11,
              "notaMinima": 2434
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 10,
              "notaMinima": 2083
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 5,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 43,
              "notaMinima": 2462
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 35,
              "notaMinima": 2796
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 3,
              "notaMinima": 3198
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 3,
              "notaMinima": 2408
            },
            {
              "tipo": "Escola pública",
              "vagas": 4,
              "candidatos": 29,
              "notaMinima": 1809
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 18,
              "notaMinima": 3000
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 2,
              "notaMinima": 1767
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 5,
              "notaMinima": 2392
            },
            {
              "tipo": "Escola pública",
              "vagas": 4,
              "candidatos": 23,
              "notaMinima": 1599
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 21,
              "notaMinima": 1819
            }
          ]
        }
      ]
    },
    {
      "id": 27,
      "nome": "História - bacharelado",
      "instituicao": "UEPG",
      "grupo": "História",
      "pagina": "historia.html",
      "modalidade": "Bacharelado",
      "salariosAtuais": [
        {
          "cargo": "Historiador",
          "salario": null,
          "referencia": "Indeed — salário-base médio"
        }
      ],
      "cotas": [
        {
          "ano": "2016",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 1,
              "notaMinima": 2415
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 13,
              "notaMinima": 2398
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 7,
              "candidatos": 24,
              "notaMinima": 2748
            }
          ]
        },
        {
          "ano": "2019",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 1,
              "notaMinima": 2168
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 8,
              "notaMinima": 1705
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 8,
              "candidatos": 17,
              "notaMinima": 3001
            }
          ]
        },
        {
          "ano": "2020",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 4,
              "notaMinima": 3028
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 15,
              "candidatos": 16,
              "notaMinima": 2110
            }
          ]
        },
        {
          "ano": "2021 (Primavera)",
          "tipoCota": [
            {
              "tipo": "Escola pública",
              "vagas": 8,
              "candidatos": 2,
              "notaMinima": 2942
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 7,
              "candidatos": 15,
              "notaMinima": 2371
            }
          ]
        },
        {
          "ano": "2022",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 3,
              "notaMinima": 1875
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 16,
              "notaMinima": 1875
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 2,
              "notaMinima": 2007
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 9,
              "notaMinima": 2007
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 4,
              "candidatos": 7,
              "notaMinima": 2559
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": 2819
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 4,
              "notaMinima": 2513
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 4,
              "candidatos": 5,
              "notaMinima": 2593
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 9,
              "notaMinima": 2351
            }
          ]
        }
      ]
    },
    {
      "id": 28,
      "nome": "História - licenciatura",
      "instituicao": "UEPG",
      "grupo": "História",
      "pagina": "historia.html",
      "modalidade": "Licenciatura",
      "salariosAtuais": [
        {
          "cargo": "Professor de História",
          "salario": 2614,
          "referencia": "Indeed — salário-base médio"
        }
      ],
      "cotas": [
        {
          "ano": "2016",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 6,
              "notaMinima": 2409
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 101,
              "notaMinima": 2762
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 7,
              "candidatos": 90,
              "notaMinima": 2897
            }
          ]
        },
        {
          "ano": "2018",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 5,
              "candidatos": 5,
              "notaMinima": 861
            },
            {
              "tipo": "Escola pública",
              "vagas": 21,
              "candidatos": 65,
              "notaMinima": 2704
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 26,
              "candidatos": 71,
              "notaMinima": 3013
            }
          ]
        },
        {
          "ano": "2019",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 5,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 54,
              "notaMinima": 3152
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 8,
              "candidatos": 54,
              "notaMinima": 3443
            }
          ]
        },
        {
          "ano": "2020",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 4,
              "notaMinima": 4012
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 43,
              "notaMinima": 3184
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 15,
              "candidatos": 50,
              "notaMinima": 3128
            }
          ]
        },
        {
          "ano": "2021 (Primavera)",
          "tipoCota": [
            {
              "tipo": "Escola pública",
              "vagas": 8,
              "candidatos": 37,
              "notaMinima": 3261
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 7,
              "candidatos": 57,
              "notaMinima": 4016
            }
          ]
        },
        {
          "ano": "2022",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": 3963
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 5,
              "notaMinima": 2157
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 43,
              "notaMinima": 3010
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 46,
              "notaMinima": 3802
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 6,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 20,
              "notaMinima": 2841
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 154,
              "notaMinima": 3478
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 2,
              "notaMinima": 2195
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 108,
              "notaMinima": 3913
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 4,
              "notaMinima": 4266
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 7,
              "notaMinima": 1223
            },
            {
              "tipo": "Escola pública",
              "vagas": 4,
              "candidatos": 74,
              "notaMinima": 3695
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 3,
              "notaMinima": 2479
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 63,
              "notaMinima": 4109
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 11,
              "notaMinima": 3061
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 7,
              "notaMinima": 2748
            },
            {
              "tipo": "Escola pública",
              "vagas": 4,
              "candidatos": 64,
              "notaMinima": 3831
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 3,
              "notaMinima": 2195
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 68,
              "notaMinima": 4022
            }
          ]
        }
      ]
    },
    {
      "id": 29,
      "nome": "Jornalismo - bacharelado",
      "instituicao": "UEPG",
      "grupo": "Jornalismo",
      "pagina": "jornalismo.html",
      "modalidade": "Bacharelado",
      "salariosAtuais": [
        {
          "cargo": "Jornalista",
          "salario": 3542,
          "referencia": "Indeed — salário-base médio"
        }
      ],
      "cotas": [
        {
          "ano": "2016",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 4,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 55,
              "notaMinima": 2708
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 7,
              "candidatos": 95,
              "notaMinima": 3425
            }
          ]
        },
        {
          "ano": "2018",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 2,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 32,
              "notaMinima": 2564
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 7,
              "candidatos": 62,
              "notaMinima": 3793
            }
          ]
        },
        {
          "ano": "2019",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 3,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 31,
              "notaMinima": 2847
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 7,
              "candidatos": 74,
              "notaMinima": 3955
            }
          ]
        },
        {
          "ano": "2020",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 4,
              "candidatos": 1,
              "notaMinima": 2082
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 27,
              "notaMinima": 2391
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 15,
              "candidatos": 70,
              "notaMinima": 3987
            }
          ]
        },
        {
          "ano": "2021 (Primavera)",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 3,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 34,
              "notaMinima": 3563
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 8,
              "candidatos": 98,
              "notaMinima": 4440
            }
          ]
        },
        {
          "ano": "2022",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": 2902
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 3,
              "notaMinima": 1625
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 27,
              "notaMinima": 2388
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 12,
              "candidatos": 59,
              "notaMinima": 3771
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 5,
              "notaMinima": 2409
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 1,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 29,
              "notaMinima": 2453
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": 2373
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 12,
              "candidatos": 38,
              "notaMinima": 3969
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 3,
              "notaMinima": 1728
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 2,
              "notaMinima": 2578
            },
            {
              "tipo": "Escola pública",
              "vagas": 4,
              "candidatos": 31,
              "notaMinima": 2950
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 2,
              "notaMinima": 2001
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 12,
              "candidatos": 38,
              "notaMinima": 3563
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 4,
              "notaMinima": 2846
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 3,
              "notaMinima": 2436
            },
            {
              "tipo": "Escola pública",
              "vagas": 4,
              "candidatos": 22,
              "notaMinima": 3596
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 5,
              "notaMinima": 3370
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 12,
              "candidatos": 33,
              "notaMinima": 4187
            }
          ]
        }
      ]
    },
    {
      "id": 30,
      "nome": "Letras - licenciatura (Vespertino)",
      "instituicao": "UEPG",
      "grupo": "Letras",
      "pagina": "letras.html",
      "modalidade": "Licenciatura - Vespertino",
      "salariosAtuais": [
        {
          "cargo": "Professor de Língua Portuguesa / Literatura",
          "salario": 1992,
          "referencia": "Indeed — salário-base médio"
        }
      ],
      "cotas": [
        {
          "ano": "2022",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 3,
              "candidatos": 3,
              "notaMinima": 1984
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 6,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 24,
              "candidatos": 11,
              "notaMinima": 1402
            },
            {
              "tipo": "PcD",
              "vagas": 3,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 24,
              "candidatos": 22,
              "notaMinima": 1402
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 3,
              "candidatos": 1,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 6,
              "candidatos": 3,
              "notaMinima": 3741
            },
            {
              "tipo": "Escola pública",
              "vagas": 24,
              "candidatos": 30,
              "notaMinima": 1936
            },
            {
              "tipo": "PcD",
              "vagas": 3,
              "candidatos": 2,
              "notaMinima": 1767
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 24,
              "candidatos": 49,
              "notaMinima": 2123
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 3,
              "candidatos": 1,
              "notaMinima": 3057
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 6,
              "candidatos": 3,
              "notaMinima": 511
            },
            {
              "tipo": "Escola pública",
              "vagas": 8,
              "candidatos": 27,
              "notaMinima": 1604
            },
            {
              "tipo": "PcD",
              "vagas": 3,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 24,
              "candidatos": 35,
              "notaMinima": 1106
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 3,
              "candidatos": 5,
              "notaMinima": 1792
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 6,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 8,
              "candidatos": 16,
              "notaMinima": 1371
            },
            {
              "tipo": "PcD",
              "vagas": 3,
              "candidatos": 2,
              "notaMinima": 1670
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 24,
              "candidatos": 39,
              "notaMinima": 1896
            }
          ]
        }
      ]
    },
    {
      "id": 31,
      "nome": "Letras - licenciatura (Noturno)",
      "instituicao": "UEPG",
      "grupo": "Letras",
      "pagina": "letras.html",
      "modalidade": "Licenciatura - Noturno",
      "salariosAtuais": [
        {
          "cargo": "Professor de Língua Portuguesa / Literatura",
          "salario": 1992,
          "referencia": "Indeed — salário-base médio"
        }
      ],
      "cotas": [
        {
          "ano": "2022",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 3,
              "candidatos": 1,
              "notaMinima": 2737
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 6,
              "candidatos": 2,
              "notaMinima": 3116
            },
            {
              "tipo": "Escola pública",
              "vagas": 24,
              "candidatos": 35,
              "notaMinima": 842
            },
            {
              "tipo": "PcD",
              "vagas": 3,
              "candidatos": 2,
              "notaMinima": 1584
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 24,
              "candidatos": 32,
              "notaMinima": 2531
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 3,
              "candidatos": 6,
              "notaMinima": 2473
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 6,
              "candidatos": 13,
              "notaMinima": 1501
            },
            {
              "tipo": "Escola pública",
              "vagas": 24,
              "candidatos": 109,
              "notaMinima": 2726
            },
            {
              "tipo": "PcD",
              "vagas": 3,
              "candidatos": 1,
              "notaMinima": 1933
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 24,
              "candidatos": 76,
              "notaMinima": 3155
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 3,
              "candidatos": 1,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 6,
              "candidatos": 13,
              "notaMinima": 2319
            },
            {
              "tipo": "Escola pública",
              "vagas": 8,
              "candidatos": 82,
              "notaMinima": 2578
            },
            {
              "tipo": "PcD",
              "vagas": 3,
              "candidatos": 1,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 24,
              "candidatos": 81,
              "notaMinima": 3198
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 3,
              "candidatos": 6,
              "notaMinima": 2321
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 6,
              "candidatos": 5,
              "notaMinima": 1616
            },
            {
              "tipo": "Escola pública",
              "vagas": 8,
              "candidatos": 55,
              "notaMinima": 2740
            },
            {
              "tipo": "PcD",
              "vagas": 3,
              "candidatos": 6,
              "notaMinima": 1535
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 24,
              "candidatos": 55,
              "notaMinima": 3196
            }
          ]
        }
      ]
    },
    {
      "id": 32,
      "nome": "Matemática - licenciatura",
      "instituicao": "UEPG",
      "grupo": "Matemática",
      "pagina": "matematica.html",
      "modalidade": "Licenciatura",
      "salariosAtuais": [
        {
          "cargo": "Professor de Matemática",
          "salario": 2614,
          "referencia": "Indeed — salário-base médio"
        }
      ],
      "cotas": [
        {
          "ano": "2016",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 5,
              "notaMinima": 2014
            },
            {
              "tipo": "Escola pública",
              "vagas": 9,
              "candidatos": 50,
              "notaMinima": 2130
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 39,
              "notaMinima": 1827
            }
          ]
        },
        {
          "ano": "2018",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 3,
              "notaMinima": 1951
            },
            {
              "tipo": "Escola pública",
              "vagas": 9,
              "candidatos": 26,
              "notaMinima": 2314
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 10,
              "candidatos": 20,
              "notaMinima": 1841
            }
          ]
        },
        {
          "ano": "2019",
          "tipoCota": [
            {
              "tipo": "Escola pública",
              "vagas": 11,
              "candidatos": 15,
              "notaMinima": 1901
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 28,
              "notaMinima": 2538
            }
          ]
        },
        {
          "ano": "2020",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 5,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 18,
              "candidatos": 4,
              "notaMinima": 2331
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 22,
              "candidatos": 17,
              "notaMinima": 2388
            }
          ]
        },
        {
          "ano": "2021 (Primavera)",
          "tipoCota": [
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 13,
              "notaMinima": 2015
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 21,
              "notaMinima": 2530
            }
          ]
        },
        {
          "ano": "2022",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 5,
              "candidatos": 1,
              "notaMinima": 2996
            },
            {
              "tipo": "Escola pública",
              "vagas": 18,
              "candidatos": 17,
              "notaMinima": 1769
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 18,
              "candidatos": 13,
              "notaMinima": 1769
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 5,
              "candidatos": 2,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 18,
              "candidatos": 38,
              "notaMinima": 1937
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 18,
              "candidatos": 48,
              "notaMinima": 2468
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 5,
              "candidatos": 2,
              "notaMinima": 2856
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 23,
              "notaMinima": 2078
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 18,
              "candidatos": 43,
              "notaMinima": 2281
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 5,
              "candidatos": 2,
              "notaMinima": 2326
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 25,
              "notaMinima": 1891
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 18,
              "candidatos": 27,
              "notaMinima": 1887
            }
          ]
        }
      ]
    },
    {
      "id": 33,
      "nome": "Matemática Aplicada - bacharelado",
      "instituicao": "UEPG",
      "grupo": "Matemática Aplicada",
      "pagina": "matematica-aplicada.html",
      "modalidade": "Bacharelado",
      "salariosAtuais": [
        {
          "cargo": "Matemático Aplicado",
          "salario": 2614,
          "referencia": "Indeed — salário-base médio"
        }
      ],
      "cotas": [
        {
          "ano": "2016",
          "tipoCota": [
            {
              "tipo": "Escola pública",
              "vagas": 11,
              "candidatos": 4,
              "notaMinima": 2115
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 4,
              "notaMinima": 1957
            }
          ]
        },
        {
          "ano": "2018",
          "tipoCota": [
            {
              "tipo": "Escola pública",
              "vagas": 5,
              "candidatos": 3,
              "notaMinima": 2191
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 5,
              "candidatos": 8,
              "notaMinima": 2353
            }
          ]
        },
        {
          "ano": "2019",
          "tipoCota": [
            {
              "tipo": "Escola pública",
              "vagas": 2,
              "candidatos": 2,
              "notaMinima": 1386
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 8,
              "candidatos": 10,
              "notaMinima": 1917
            }
          ]
        },
        {
          "ano": "2020",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 9,
              "candidatos": 2,
              "notaMinima": 2810
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 6,
              "notaMinima": 2513
            }
          ]
        },
        {
          "ano": "2021 (Primavera)",
          "tipoCota": [
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 2,
              "notaMinima": 1555
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 6,
              "candidatos": 5,
              "notaMinima": 2709
            }
          ]
        },
        {
          "ano": "2022",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 1,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 9,
              "candidatos": 2,
              "notaMinima": 2571
            },
            {
              "tipo": "PcD",
              "vagas": 1,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 6,
              "notaMinima": 1918
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 1,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 9,
              "candidatos": 2,
              "notaMinima": 2689
            },
            {
              "tipo": "PcD",
              "vagas": 1,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 3,
              "notaMinima": 2689
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 1,
              "candidatos": 1,
              "notaMinima": 3029
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 3,
              "candidatos": 4,
              "notaMinima": 1957
            },
            {
              "tipo": "PcD",
              "vagas": 1,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 5,
              "notaMinima": 2697
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 1,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 3,
              "candidatos": 4,
              "notaMinima": 1773
            },
            {
              "tipo": "PcD",
              "vagas": 1,
              "candidatos": 1,
              "notaMinima": 4030
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 5,
              "notaMinima": 2800
            }
          ]
        }
      ]
    },
    {
      "id": 34,
      "nome": "Medicina",
      "instituicao": "UEPG",
      "grupo": "Medicina",
      "pagina": "medicina.html",
      "modalidade": "Bacharelado",
      "salariosAtuais": [
        {
          "cargo": "Médico",
          "salario": 5447,
          "referencia": "Indeed — salário-base médio"
        }
      ],
      "cotas": [
        {
          "ano": "2016",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 46,
              "notaMinima": 4499
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 617,
              "notaMinima": 5142
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 7,
              "candidatos": 1615,
              "notaMinima": 5868
            }
          ]
        },
        {
          "ano": "2017",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 3,
              "candidatos": 32,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 0,
              "candidatos": 0,
              "notaMinima": 4400
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 482,
              "notaMinima": 4971
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 15,
              "candidatos": 2574,
              "notaMinima": 5484
            }
          ]
        },
        {
          "ano": "2018",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 46,
              "notaMinima": 4857
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 616,
              "notaMinima": 5224
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 8,
              "candidatos": 1582,
              "notaMinima": 5784
            }
          ]
        },
        {
          "ano": "2019",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 32,
              "notaMinima": 4648
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 477,
              "notaMinima": 5101
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 8,
              "candidatos": 1414,
              "notaMinima": 5650
            }
          ]
        },
        {
          "ano": "2020",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 59,
              "notaMinima": 4397
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 1013,
              "notaMinima": 5206
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 15,
              "candidatos": 3673,
              "notaMinima": 5910
            }
          ]
        },
        {
          "ano": "2021 (Primavera)",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 54,
              "notaMinima": 4177
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 828,
              "notaMinima": 5587
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 7,
              "candidatos": 3373,
              "notaMinima": 6160
            }
          ]
        },
        {
          "ano": "2022",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 65,
              "notaMinima": 5151
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 67,
              "notaMinima": 4185
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 643,
              "notaMinima": 5139
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 32,
              "notaMinima": 4210
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 2107,
              "notaMinima": 5857
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 83,
              "notaMinima": 5965
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 50,
              "notaMinima": 4032
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 662,
              "notaMinima": 5514
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 47,
              "notaMinima": 5667
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 1884,
              "notaMinima": 6312
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 86,
              "notaMinima": 5285
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 4,
              "candidatos": 57,
              "notaMinima": 4363
            },
            {
              "tipo": "Escola pública",
              "vagas": 5,
              "candidatos": 610,
              "notaMinima": 5789
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 79,
              "notaMinima": 5380
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 14,
              "candidatos": 1814,
              "notaMinima": 6118
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 124,
              "notaMinima": 5736
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 4,
              "candidatos": 63,
              "notaMinima": 4624
            },
            {
              "tipo": "Escola pública",
              "vagas": 5,
              "candidatos": 634,
              "notaMinima": 5975
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 95,
              "notaMinima": 5933
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 14,
              "candidatos": 2182,
              "notaMinima": 6352
            }
          ]
        }
      ]
    },
    {
      "id": 35,
      "nome": "Música - licenciatura",
      "instituicao": "UEPG",
      "grupo": "Música",
      "pagina": "musica.html",
      "modalidade": "Licenciatura",
      "salariosAtuais": [
        {
          "cargo": "Professor de Música",
          "salario": 2334,
          "referencia": "Indeed — salário-base médio"
        }
      ],
      "cotas": [
        {
          "ano": "2016",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 2,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 15,
              "notaMinima": 1708
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 7,
              "candidatos": 33,
              "notaMinima": 2160
            }
          ]
        },
        {
          "ano": "2018",
          "tipoCota": [
            {
              "tipo": "Escola pública",
              "vagas": 8,
              "candidatos": 17,
              "notaMinima": 2459
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 7,
              "candidatos": 17,
              "notaMinima": 1723
            }
          ]
        },
        {
          "ano": "2019",
          "tipoCota": [
            {
              "tipo": "Escola pública",
              "vagas": 8,
              "candidatos": 12,
              "notaMinima": 839
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 7,
              "candidatos": 21,
              "notaMinima": 2728
            }
          ]
        },
        {
          "ano": "2020",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": 3025
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 9,
              "notaMinima": 2314
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 7,
              "candidatos": 17,
              "notaMinima": 2219
            }
          ]
        },
        {
          "ano": "2022",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 1,
              "candidatos": 1,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 4,
              "notaMinima": 2006
            },
            {
              "tipo": "PcD",
              "vagas": 1,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 5,
              "candidatos": 17,
              "notaMinima": 2450
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 1,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 3,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 21,
              "notaMinima": 2497
            },
            {
              "tipo": "PcD",
              "vagas": 1,
              "candidatos": 4,
              "notaMinima": 2278
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 5,
              "candidatos": 25,
              "notaMinima": 2645
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 1,
              "candidatos": 1,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 2,
              "notaMinima": 3261
            },
            {
              "tipo": "Escola pública",
              "vagas": 2,
              "candidatos": 16,
              "notaMinima": 2531
            },
            {
              "tipo": "PcD",
              "vagas": 1,
              "candidatos": 2,
              "notaMinima": 2245
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 5,
              "candidatos": 17,
              "notaMinima": 3680
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 1,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 2,
              "candidatos": 14,
              "notaMinima": 2642
            },
            {
              "tipo": "PcD",
              "vagas": 1,
              "candidatos": 2,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 5,
              "candidatos": 16,
              "notaMinima": 2107
            }
          ]
        }
      ]
    },
    {
      "id": 36,
      "nome": "Nutrição - bacharelado",
      "instituicao": "UEPG",
      "grupo": "Nutrição",
      "pagina": "nutricao.html",
      "modalidade": "Bacharelado",
      "salariosAtuais": [
        {
          "cargo": "Nutricionista",
          "salario": 3362,
          "referencia": "Indeed — salário-base médio"
        }
      ],
      "cotas": [
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 3,
              "notaMinima": 2477
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 8,
              "notaMinima": 2621
            },
            {
              "tipo": "Escola pública",
              "vagas": 4,
              "candidatos": 133,
              "notaMinima": 3326
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 3,
              "notaMinima": 1816
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 116,
              "notaMinima": 3652
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 4,
              "notaMinima": 2525
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 10,
              "notaMinima": 2628
            },
            {
              "tipo": "Escola pública",
              "vagas": 4,
              "candidatos": 90,
              "notaMinima": 3483
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 5,
              "notaMinima": 2736
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 92,
              "notaMinima": 4006
            }
          ]
        }
      ]
    },
    {
      "id": 37,
      "nome": "Odontologia",
      "instituicao": "UEPG",
      "grupo": "Odontologia",
      "pagina": "odontologia.html",
      "modalidade": "Bacharelado",
      "salariosAtuais": [
        {
          "cargo": "Dentista",
          "salario": 4634,
          "referencia": "Indeed — salário-base médio"
        }
      ],
      "cotas": [
        {
          "ano": "2016",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 15,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 9,
              "candidatos": 192,
              "notaMinima": 3139
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 356,
              "notaMinima": 3966
            }
          ]
        },
        {
          "ano": "2018",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 9,
              "notaMinima": 2493
            },
            {
              "tipo": "Escola pública",
              "vagas": 9,
              "candidatos": 157,
              "notaMinima": 3242
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 10,
              "candidatos": 275,
              "notaMinima": 4024
            }
          ]
        },
        {
          "ano": "2019",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 8,
              "notaMinima": 2807
            },
            {
              "tipo": "Escola pública",
              "vagas": 9,
              "candidatos": 139,
              "notaMinima": 3276
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 241,
              "notaMinima": 4226
            }
          ]
        },
        {
          "ano": "2020",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 5,
              "candidatos": 7,
              "notaMinima": 1924
            },
            {
              "tipo": "Escola pública",
              "vagas": 18,
              "candidatos": 136,
              "notaMinima": 3126
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 22,
              "candidatos": 312,
              "notaMinima": 4009
            }
          ]
        },
        {
          "ano": "2021 (Primavera)",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 5,
              "notaMinima": 2150
            },
            {
              "tipo": "Escola pública",
              "vagas": 9,
              "candidatos": 117,
              "notaMinima": 3497
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 303,
              "notaMinima": 4413
            }
          ]
        },
        {
          "ano": "2022",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 2,
              "notaMinima": 1779
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 5,
              "candidatos": 4,
              "notaMinima": 1731
            },
            {
              "tipo": "Escola pública",
              "vagas": 18,
              "candidatos": 111,
              "notaMinima": 2849
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 2,
              "notaMinima": 2099
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 18,
              "candidatos": 193,
              "notaMinima": 4017
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 8,
              "notaMinima": 2862
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 5,
              "candidatos": 7,
              "notaMinima": 2157
            },
            {
              "tipo": "Escola pública",
              "vagas": 18,
              "candidatos": 91,
              "notaMinima": 3042
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 2,
              "notaMinima": 2028
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 18,
              "candidatos": 161,
              "notaMinima": 4274
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 6,
              "notaMinima": 3477
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 5,
              "candidatos": 10,
              "notaMinima": 2131
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 96,
              "notaMinima": 3661
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 5,
              "notaMinima": 3102
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 18,
              "candidatos": 153,
              "notaMinima": 4266
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 8,
              "notaMinima": 3078
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 5,
              "candidatos": 7,
              "notaMinima": 2467
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 90,
              "notaMinima": 3646
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 4,
              "notaMinima": 2881
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 18,
              "candidatos": 206,
              "notaMinima": 4414
            }
          ]
        }
      ]
    },
    {
      "id": 38,
      "nome": "Pedagogia - licenciatura (Matutino)",
      "instituicao": "UEPG",
      "grupo": "Pedagogia",
      "pagina": "pedagogia.html",
      "modalidade": "Licenciatura - Matutino",
      "salariosAtuais": [
        {
          "cargo": "Pedagogo / Professor de Educação Infantil ou Anos Iniciais",
          "salario": 2526,
          "referencia": "Indeed — salário-base médio"
        }
      ],
      "cotas": [
        {
          "ano": "2016",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 5,
              "notaMinima": 2528
            },
            {
              "tipo": "Escola pública",
              "vagas": 4,
              "candidatos": 44,
              "notaMinima": 2506
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 5,
              "candidatos": 44,
              "notaMinima": 2405
            }
          ]
        },
        {
          "ano": "2018",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 2,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 5,
              "candidatos": 34,
              "notaMinima": 2674
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 7,
              "candidatos": 34,
              "notaMinima": 2670
            }
          ]
        },
        {
          "ano": "2019",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 1,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 5,
              "candidatos": 36,
              "notaMinima": 2627
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 7,
              "candidatos": 34,
              "notaMinima": 2804
            }
          ]
        },
        {
          "ano": "2020",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 2,
              "notaMinima": 1899
            },
            {
              "tipo": "Escola pública",
              "vagas": 10,
              "candidatos": 19,
              "notaMinima": 2239
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 13,
              "candidatos": 29,
              "notaMinima": 957
            }
          ]
        },
        {
          "ano": "2021 (Primavera)",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 2,
              "notaMinima": 2749
            },
            {
              "tipo": "Escola pública",
              "vagas": 5,
              "candidatos": 17,
              "notaMinima": 2465
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 6,
              "candidatos": 18,
              "notaMinima": 3225
            }
          ]
        },
        {
          "ano": "2022",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 1,
              "candidatos": 1,
              "notaMinima": 1967
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 3,
              "notaMinima": 2082
            },
            {
              "tipo": "Escola pública",
              "vagas": 11,
              "candidatos": 32,
              "notaMinima": 2200
            },
            {
              "tipo": "PcD",
              "vagas": 1,
              "candidatos": 2,
              "notaMinima": 2566
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 10,
              "candidatos": 22,
              "notaMinima": 2879
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 1,
              "candidatos": 3,
              "notaMinima": 1858
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 4,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 11,
              "candidatos": 118,
              "notaMinima": 2887
            },
            {
              "tipo": "PcD",
              "vagas": 1,
              "candidatos": 2,
              "notaMinima": 2731
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 10,
              "candidatos": 66,
              "notaMinima": 3507
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 1,
              "candidatos": 5,
              "notaMinima": 1170
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 17,
              "notaMinima": 2787
            },
            {
              "tipo": "Escola pública",
              "vagas": 3,
              "candidatos": 104,
              "notaMinima": 3256
            },
            {
              "tipo": "PcD",
              "vagas": 1,
              "candidatos": 3,
              "notaMinima": 2468
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 65,
              "notaMinima": 3332
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 1,
              "candidatos": 7,
              "notaMinima": 2937
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 6,
              "notaMinima": 2175
            },
            {
              "tipo": "Escola pública",
              "vagas": 3,
              "candidatos": 78,
              "notaMinima": 3226
            },
            {
              "tipo": "PcD",
              "vagas": 1,
              "candidatos": 4,
              "notaMinima": 3296
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 41,
              "notaMinima": 3544
            }
          ]
        }
      ]
    },
    {
      "id": 39,
      "nome": "Pedagogia - licenciatura (Noturno)",
      "instituicao": "UEPG",
      "grupo": "Pedagogia",
      "pagina": "pedagogia.html",
      "modalidade": "Licenciatura - Noturno",
      "salariosAtuais": [
        {
          "cargo": "Pedagogo / Professor de Educação Infantil ou Anos Iniciais",
          "salario": 2526,
          "referencia": "Indeed — salário-base médio"
        }
      ],
      "cotas": [
        {
          "ano": "2016",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 7,
              "notaMinima": 1737
            },
            {
              "tipo": "Escola pública",
              "vagas": 9,
              "candidatos": 118,
              "notaMinima": 2448
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 92,
              "notaMinima": 2141
            }
          ]
        },
        {
          "ano": "2018",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 11,
              "notaMinima": 2458
            },
            {
              "tipo": "Escola pública",
              "vagas": 11,
              "candidatos": 105,
              "notaMinima": 2584
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 13,
              "candidatos": 80,
              "notaMinima": 2560
            }
          ]
        },
        {
          "ano": "2019",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 6,
              "notaMinima": 2827
            },
            {
              "tipo": "Escola pública",
              "vagas": 11,
              "candidatos": 78,
              "notaMinima": 2569
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 13,
              "candidatos": 66,
              "notaMinima": 1629
            }
          ]
        },
        {
          "ano": "2020",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 5,
              "candidatos": 4,
              "notaMinima": 2072
            },
            {
              "tipo": "Escola pública",
              "vagas": 21,
              "candidatos": 50,
              "notaMinima": 2423
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 26,
              "candidatos": 38,
              "notaMinima": 202
            }
          ]
        },
        {
          "ano": "2021 (Primavera)",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 8,
              "notaMinima": 2576
            },
            {
              "tipo": "Escola pública",
              "vagas": 10,
              "candidatos": 59,
              "notaMinima": 3026
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 13,
              "candidatos": 45,
              "notaMinima": 3166
            }
          ]
        },
        {
          "ano": "2022",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 3,
              "candidatos": 4,
              "notaMinima": 1912
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 5,
              "candidatos": 4,
              "notaMinima": 1310
            },
            {
              "tipo": "Escola pública",
              "vagas": 21,
              "candidatos": 60,
              "notaMinima": 2251
            },
            {
              "tipo": "PcD",
              "vagas": 3,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 20,
              "candidatos": 36,
              "notaMinima": 2491
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 3,
              "candidatos": 7,
              "notaMinima": 2306
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 5,
              "candidatos": 20,
              "notaMinima": 1770
            },
            {
              "tipo": "Escola pública",
              "vagas": 21,
              "candidatos": 258,
              "notaMinima": 2796
            },
            {
              "tipo": "PcD",
              "vagas": 3,
              "candidatos": 3,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 20,
              "candidatos": 140,
              "notaMinima": 3199
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 3,
              "candidatos": 9,
              "notaMinima": 2258
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 5,
              "candidatos": 13,
              "notaMinima": 2048
            },
            {
              "tipo": "Escola pública",
              "vagas": 7,
              "candidatos": 231,
              "notaMinima": 2908
            },
            {
              "tipo": "PcD",
              "vagas": 3,
              "candidatos": 5,
              "notaMinima": 2010
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 20,
              "candidatos": 94,
              "notaMinima": 3158
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 3,
              "candidatos": 7,
              "notaMinima": 2891
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 5,
              "candidatos": 16,
              "notaMinima": 1967
            },
            {
              "tipo": "Escola pública",
              "vagas": 7,
              "candidatos": 164,
              "notaMinima": 2872
            },
            {
              "tipo": "PcD",
              "vagas": 3,
              "candidatos": 4,
              "notaMinima": 1303
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 20,
              "candidatos": 89,
              "notaMinima": 3117
            }
          ]
        }
      ]
    },
    {
      "id": 40,
      "nome": "Química - licenciatura",
      "instituicao": "UEPG",
      "grupo": "Química",
      "pagina": "quimica.html",
      "modalidade": "Licenciatura",
      "salariosAtuais": [
        {
          "cargo": "Professor de Química",
          "salario": 2656,
          "referencia": "Indeed — salário-base médio"
        }
      ],
      "cotas": [
        {
          "ano": "2016",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 2,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 4,
              "candidatos": 28,
              "notaMinima": 2563
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 5,
              "candidatos": 24,
              "notaMinima": 2418
            }
          ]
        },
        {
          "ano": "2018",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 2,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 4,
              "candidatos": 16,
              "notaMinima": 2437
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 5,
              "candidatos": 34,
              "notaMinima": 3100
            }
          ]
        },
        {
          "ano": "2019",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 2,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 4,
              "candidatos": 14,
              "notaMinima": 1819
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 5,
              "candidatos": 27,
              "notaMinima": 2761
            }
          ]
        },
        {
          "ano": "2020",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 9,
              "candidatos": 8,
              "notaMinima": 2003
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 12,
              "notaMinima": 2017
            }
          ]
        },
        {
          "ano": "2021 (Primavera)",
          "tipoCota": [
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 3,
              "notaMinima": 1926
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 6,
              "candidatos": 10,
              "notaMinima": 2103
            }
          ]
        },
        {
          "ano": "2022",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 1,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 9,
              "candidatos": 6,
              "notaMinima": 1710
            },
            {
              "tipo": "PcD",
              "vagas": 1,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 11,
              "notaMinima": 1494
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 1,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 2,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 9,
              "candidatos": 40,
              "notaMinima": 2484
            },
            {
              "tipo": "PcD",
              "vagas": 1,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 35,
              "notaMinima": 3123
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 1,
              "candidatos": 3,
              "notaMinima": 2564
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 3,
              "candidatos": 19,
              "notaMinima": 2398
            },
            {
              "tipo": "PcD",
              "vagas": 1,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 29,
              "notaMinima": 3505
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 1,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 3,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 3,
              "candidatos": 17,
              "notaMinima": 2389
            },
            {
              "tipo": "PcD",
              "vagas": 1,
              "candidatos": 2,
              "notaMinima": 1913
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 18,
              "notaMinima": 3074
            }
          ]
        }
      ]
    },
    {
      "id": 41,
      "nome": "Química Tecnológica - bacharelado",
      "instituicao": "UEPG",
      "grupo": "Química Tecnológica",
      "pagina": "quimica-tecnologica.html",
      "modalidade": "Bacharelado",
      "salariosAtuais": [
        {
          "cargo": "Químico Tecnológico / Químico Industrial",
          "salario": 2855,
          "referencia": "Indeed — salário-base médio"
        }
      ],
      "cotas": [
        {
          "ano": "2016",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 2,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 4,
              "candidatos": 14,
              "notaMinima": 2214
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 5,
              "candidatos": 30,
              "notaMinima": 2656
            }
          ]
        },
        {
          "ano": "2018",
          "tipoCota": [
            {
              "tipo": "Escola pública",
              "vagas": 5,
              "candidatos": 13,
              "notaMinima": 2583
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 5,
              "candidatos": 19,
              "notaMinima": 3162
            }
          ]
        },
        {
          "ano": "2019",
          "tipoCota": [
            {
              "tipo": "Escola pública",
              "vagas": 5,
              "candidatos": 10,
              "notaMinima": 2324
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 5,
              "candidatos": 24,
              "notaMinima": 3154
            }
          ]
        },
        {
          "ano": "2020",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 9,
              "candidatos": 12,
              "notaMinima": 2254
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 29,
              "notaMinima": 2718
            }
          ]
        },
        {
          "ano": "2021 (Primavera)",
          "tipoCota": [
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 11,
              "notaMinima": 2761
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 6,
              "candidatos": 19,
              "notaMinima": 3600
            }
          ]
        },
        {
          "ano": "2022",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 1,
              "candidatos": 1,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": 2538
            },
            {
              "tipo": "Escola pública",
              "vagas": 9,
              "candidatos": 11,
              "notaMinima": 1633
            },
            {
              "tipo": "PcD",
              "vagas": 1,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 12,
              "notaMinima": 2504
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 1,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 9,
              "candidatos": 4,
              "notaMinima": 2526
            },
            {
              "tipo": "PcD",
              "vagas": 1,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 9,
              "notaMinima": 1787
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 1,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 3,
              "candidatos": 9,
              "notaMinima": 1449
            },
            {
              "tipo": "PcD",
              "vagas": 1,
              "candidatos": 1,
              "notaMinima": 3157
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 7,
              "notaMinima": 2233
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 1,
              "candidatos": 1,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": 2718
            },
            {
              "tipo": "Escola pública",
              "vagas": 3,
              "candidatos": 10,
              "notaMinima": 2499
            },
            {
              "tipo": "PcD",
              "vagas": 1,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 9,
              "notaMinima": 3279
            }
          ]
        }
      ]
    },
    {
      "id": 42,
      "nome": "Serviço Social (Matutino)",
      "instituicao": "UEPG",
      "grupo": "Serviço Social",
      "pagina": "servico-social.html",
      "modalidade": "Bacharelado - Matutino",
      "salariosAtuais": [
        {
          "cargo": "Assistente Social",
          "salario": 2890,
          "referencia": "Indeed — salário-base médio"
        }
      ],
      "cotas": [
        {
          "ano": "2016",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 10,
              "notaMinima": 2514
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 81,
              "notaMinima": 2556
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 8,
              "candidatos": 79,
              "notaMinima": 2916
            }
          ]
        },
        {
          "ano": "2018",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 3,
              "notaMinima": 3272
            },
            {
              "tipo": "Escola pública",
              "vagas": 7,
              "candidatos": 52,
              "notaMinima": 2786
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 8,
              "candidatos": 56,
              "notaMinima": 3076
            }
          ]
        },
        {
          "ano": "2019",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 7,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 7,
              "candidatos": 58,
              "notaMinima": 2725
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 8,
              "candidatos": 68,
              "notaMinima": 3266
            }
          ]
        },
        {
          "ano": "2020",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 7,
              "notaMinima": 2451
            },
            {
              "tipo": "Escola pública",
              "vagas": 14,
              "candidatos": 42,
              "notaMinima": 2751
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 16,
              "candidatos": 50,
              "notaMinima": 2867
            }
          ]
        },
        {
          "ano": "2021 (Primavera)",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 5,
              "notaMinima": 2908
            },
            {
              "tipo": "Escola pública",
              "vagas": 7,
              "candidatos": 44,
              "notaMinima": 3108
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 8,
              "candidatos": 33,
              "notaMinima": 3886
            }
          ]
        },
        {
          "ano": "2022",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 1,
              "notaMinima": 2750
            },
            {
              "tipo": "Escola pública",
              "vagas": 13,
              "candidatos": 18,
              "notaMinima": 1226
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 2,
              "notaMinima": 1705
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 13,
              "candidatos": 17,
              "notaMinima": 2476
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": 2029
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 1,
              "notaMinima": 2287
            },
            {
              "tipo": "Escola pública",
              "vagas": 13,
              "candidatos": 25,
              "notaMinima": 2023
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 13,
              "candidatos": 17,
              "notaMinima": 2732
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 2,
              "notaMinima": 3393
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 1,
              "notaMinima": 2662
            },
            {
              "tipo": "Escola pública",
              "vagas": 4,
              "candidatos": 15,
              "notaMinima": 1922
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 13,
              "candidatos": 12,
              "notaMinima": 1888
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": 1863
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 1,
              "notaMinima": 2103
            },
            {
              "tipo": "Escola pública",
              "vagas": 4,
              "candidatos": 10,
              "notaMinima": 1930
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 2,
              "notaMinima": 1467
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 13,
              "candidatos": 13,
              "notaMinima": 2236
            }
          ]
        }
      ]
    },
    {
      "id": 43,
      "nome": "Serviço Social (Noturno)",
      "instituicao": "UEPG",
      "grupo": "Serviço Social",
      "pagina": "servico-social.html",
      "modalidade": "Bacharelado - Noturno",
      "salariosAtuais": [
        {
          "cargo": "Assistente Social",
          "salario": 2890,
          "referencia": "Indeed — salário-base médio"
        }
      ],
      "cotas": [
        {
          "ano": "2022",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 1,
              "candidatos": 2,
              "notaMinima": 2970
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 4,
              "notaMinima": 2044
            },
            {
              "tipo": "Escola pública",
              "vagas": 11,
              "candidatos": 47,
              "notaMinima": 2661
            },
            {
              "tipo": "PcD",
              "vagas": 1,
              "candidatos": 1,
              "notaMinima": 1867
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 10,
              "candidatos": 37,
              "notaMinima": 2979
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 1,
              "candidatos": 1,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 3,
              "notaMinima": 2119
            },
            {
              "tipo": "Escola pública",
              "vagas": 11,
              "candidatos": 28,
              "notaMinima": 2397
            },
            {
              "tipo": "PcD",
              "vagas": 1,
              "candidatos": 1,
              "notaMinima": 1709
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 10,
              "candidatos": 21,
              "notaMinima": 2855
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 1,
              "candidatos": 1,
              "notaMinima": 4037
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 3,
              "notaMinima": 1899
            },
            {
              "tipo": "Escola pública",
              "vagas": 3,
              "candidatos": 28,
              "notaMinima": 2661
            },
            {
              "tipo": "PcD",
              "vagas": 1,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 20,
              "notaMinima": 3053
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 1,
              "candidatos": 1,
              "notaMinima": 3249
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 5,
              "notaMinima": 2526
            },
            {
              "tipo": "Escola pública",
              "vagas": 3,
              "candidatos": 17,
              "notaMinima": 2605
            },
            {
              "tipo": "PcD",
              "vagas": 1,
              "candidatos": 1,
              "notaMinima": 2028
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 14,
              "notaMinima": 2837
            }
          ]
        }
      ]
    },
    {
      "id": 44,
      "nome": "Turismo",
      "instituicao": "UEPG",
      "grupo": "Turismo",
      "pagina": "turismo.html",
      "modalidade": "Bacharelado",
      "salariosAtuais": [
        {
          "cargo": "Profissional de Turismo / Gestor de Turismo",
          "salario": 3089,
          "referencia": "Indeed — salário-base médio"
        }
      ],
      "cotas": [
        {
          "ano": "2016",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 3,
              "notaMinima": 2209
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 13,
              "notaMinima": 1900
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 7,
              "candidatos": 40,
              "notaMinima": 2223
            }
          ]
        },
        {
          "ano": "2018",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 1,
              "notaMinima": 2181
            },
            {
              "tipo": "Escola pública",
              "vagas": 8,
              "candidatos": 14,
              "notaMinima": 1932
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 18,
              "notaMinima": 2387
            }
          ]
        },
        {
          "ano": "2019",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 2,
              "notaMinima": 1117
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 18,
              "notaMinima": 2399
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 8,
              "candidatos": 25,
              "notaMinima": 2619
            }
          ]
        },
        {
          "ano": "2020",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 1,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 7,
              "notaMinima": 2161
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 15,
              "candidatos": 14,
              "notaMinima": 1656
            }
          ]
        },
        {
          "ano": "2021 (Primavera)",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": 2602
            },
            {
              "tipo": "Escola pública",
              "vagas": 6,
              "candidatos": 5,
              "notaMinima": 2184
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 7,
              "candidatos": 8,
              "notaMinima": 2243
            }
          ]
        },
        {
          "ano": "2022",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": 1759
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 3,
              "notaMinima": 1848
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 9,
              "notaMinima": 1960
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 10,
              "notaMinima": 1759
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 12,
              "candidatos": 8,
              "notaMinima": 2091
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": 2767
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 7,
              "notaMinima": 1406
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 2,
              "notaMinima": 2797
            },
            {
              "tipo": "Escola pública",
              "vagas": 4,
              "candidatos": 7,
              "notaMinima": 2539
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 6,
              "notaMinima": 2434
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 4,
              "candidatos": 1,
              "notaMinima": 1737
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 11,
              "candidatos": 4,
              "notaMinima": 1987
            }
          ]
        }
      ]
    },
    {
      "id": 45,
      "nome": "Zootecnia",
      "instituicao": "UEPG",
      "grupo": "Zootecnia",
      "pagina": "zootecnia.html",
      "modalidade": "Bacharelado",
      "salariosAtuais": [
        {
          "cargo": "Zootecnista",
          "salario": 4272,
          "referencia": "Indeed — salário-base médio"
        }
      ],
      "cotas": [
        {
          "ano": "2016",
          "tipoCota": [
            {
              "tipo": "Escola pública",
              "vagas": 8,
              "candidatos": 70,
              "notaMinima": 2406
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 8,
              "candidatos": 80,
              "notaMinima": 2705
            }
          ]
        },
        {
          "ano": "2018",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 5,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 7,
              "candidatos": 52,
              "notaMinima": 2220
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 68,
              "notaMinima": 2919
            }
          ]
        },
        {
          "ano": "2019",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 1,
              "candidatos": 2,
              "notaMinima": null
            },
            {
              "tipo": "Escola pública",
              "vagas": 7,
              "candidatos": 67,
              "notaMinima": 2645
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 9,
              "candidatos": 67,
              "notaMinima": 2899
            }
          ]
        },
        {
          "ano": "2020",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 3,
              "notaMinima": 1548
            },
            {
              "tipo": "Escola pública",
              "vagas": 14,
              "candidatos": 44,
              "notaMinima": 2208
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 17,
              "candidatos": 65,
              "notaMinima": 2536
            }
          ]
        },
        {
          "ano": "2021 (Primavera)",
          "tipoCota": [
            {
              "tipo": "Escola pública - negros",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": 2109
            },
            {
              "tipo": "Escola pública",
              "vagas": 7,
              "candidatos": 50,
              "notaMinima": 2658
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 8,
              "candidatos": 66,
              "notaMinima": 3008
            }
          ]
        },
        {
          "ano": "2022",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 3,
              "notaMinima": 1242
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 1,
              "notaMinima": 2370
            },
            {
              "tipo": "Escola pública",
              "vagas": 14,
              "candidatos": 59,
              "notaMinima": 2251
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 0,
              "notaMinima": null
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 13,
              "candidatos": 50,
              "notaMinima": 2794
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 2,
              "notaMinima": 4032
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 3,
              "candidatos": 1,
              "notaMinima": 2596
            },
            {
              "tipo": "Escola pública",
              "vagas": 14,
              "candidatos": 58,
              "notaMinima": 2419
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": 2174
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 13,
              "candidatos": 42,
              "notaMinima": 2857
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": 1902
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 4,
              "candidatos": 5,
              "notaMinima": 2138
            },
            {
              "tipo": "Escola pública",
              "vagas": 5,
              "candidatos": 50,
              "notaMinima": 2601
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 2,
              "notaMinima": 1924
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 14,
              "candidatos": 47,
              "notaMinima": 3033
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Negros",
              "vagas": 2,
              "candidatos": 2,
              "notaMinima": 2368
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": 4,
              "candidatos": 3,
              "notaMinima": 2080
            },
            {
              "tipo": "Escola pública",
              "vagas": 5,
              "candidatos": 58,
              "notaMinima": 2902
            },
            {
              "tipo": "PcD",
              "vagas": 2,
              "candidatos": 1,
              "notaMinima": 2109
            },
            {
              "tipo": "Ampla concorrência",
              "vagas": 14,
              "candidatos": 66,
              "notaMinima": 3380
            }
          ]
        }
      ]
    },
    {
      "id": 46,
      "nome": "Administração",
      "instituicao": "UTFPR",
      "grupo": "Administração",
      "pagina": "administracao-utfpr.html",
      "modalidade": "Bacharelado - Noturno",
      "salariosAtuais": [
        {
          "cargo": "Administrador (CBO 2521-05)",
          "salario": 5500,
          "referencia": "Tabela do projeto (medias informadas pela pagina do curso UTFPR-PG)"
        }
      ],
      "cotas": [
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 44,
              "candidatos": 198,
              "notaMinima": 281.05
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 44,
              "candidatos": 185,
              "notaMinima": 268.4
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 44,
              "candidatos": 212,
              "notaMinima": 215.5
            }
          ]
        }
      ],
      "analise": "Em 2025 o curso ofertou 44 vagas para 198 inscritos (4.5 candidatos por vaga) no turno Noturno. Em 2023 eram 44 vagas para 212 inscritos (4.82 candidatos por vaga). Os dados da UTFPR-PG disponiveis no projeto cobrem apenas a ampla concorrencia (2023-2025)."
    },
    {
      "id": 47,
      "nome": "Agronomia",
      "instituicao": "UTFPR",
      "grupo": "Agronomia",
      "pagina": "agronomia-utfpr.html",
      "modalidade": "Bacharelado - Integral",
      "salariosAtuais": [
        {
          "cargo": "Engenheiro agrônomo (CBO 2221-05)",
          "salario": 6700,
          "referencia": "Tabela do projeto (medias informadas pela pagina do curso UTFPR-PG)"
        }
      ],
      "cotas": [
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 38,
              "candidatos": 243,
              "notaMinima": 258.12
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 38,
              "candidatos": 218,
              "notaMinima": 245.8
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 38,
              "candidatos": 285,
              "notaMinima": 210.4
            }
          ]
        }
      ],
      "analise": "Em 2025 o curso ofertou 38 vagas para 243 inscritos (6.39 candidatos por vaga) no turno Integral. Em 2023 eram 38 vagas para 285 inscritos (7.5 candidatos por vaga). Os dados da UTFPR-PG disponiveis no projeto cobrem apenas a ampla concorrencia (2023-2025)."
    },
    {
      "id": 48,
      "nome": "Ciências Econômicas",
      "instituicao": "UTFPR",
      "grupo": "Ciências Econômicas",
      "pagina": "ciencias-economicas-utfpr.html",
      "modalidade": "Bacharelado - Noturno",
      "salariosAtuais": [
        {
          "cargo": "Economista (CBO 2512-05)",
          "salario": 6200,
          "referencia": "Tabela do projeto (medias informadas pela pagina do curso UTFPR-PG)"
        }
      ],
      "cotas": [
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 22,
              "candidatos": 58,
              "notaMinima": 205.45
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 22,
              "candidatos": 52,
              "notaMinima": 198.6
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 22,
              "candidatos": 74,
              "notaMinima": 185.2
            }
          ]
        }
      ],
      "analise": "Em 2025 o curso ofertou 22 vagas para 58 inscritos (2.64 candidatos por vaga) no turno Noturno. Em 2023 eram 22 vagas para 74 inscritos (3.36 candidatos por vaga). Os dados da UTFPR-PG disponiveis no projeto cobrem apenas a ampla concorrencia (2023-2025)."
    },
    {
      "id": 49,
      "nome": "Direito",
      "instituicao": "UTFPR",
      "grupo": "Direito",
      "pagina": "direito-utfpr.html",
      "modalidade": "Bacharelado - Tarde e Noite",
      "salariosAtuais": [
        {
          "cargo": "Advogado (CBO 2410-05)",
          "salario": 9000,
          "referencia": "Tabela do projeto (medias informadas pela pagina do curso UTFPR-PG)"
        }
      ],
      "cotas": [
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 44,
              "candidatos": 264,
              "notaMinima": 322.059
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 40,
              "candidatos": 149,
              "notaMinima": 307.84
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 31,
              "candidatos": 269,
              "notaMinima": 237.25
            }
          ]
        }
      ],
      "analise": "Em 2025 o curso ofertou 44 vagas para 264 inscritos (6.0 candidatos por vaga) no turno Tarde e Noite. Em 2023 eram 31 vagas para 269 inscritos (8.68 candidatos por vaga). Os dados da UTFPR-PG disponiveis no projeto cobrem apenas a ampla concorrencia (2023-2025)."
    },
    {
      "id": 50,
      "nome": "Enfermagem",
      "instituicao": "UTFPR",
      "grupo": "Enfermagem",
      "pagina": "enfermagem-utfpr.html",
      "modalidade": "Bacharelado - Integral",
      "salariosAtuais": [
        {
          "cargo": "Enfermeiro (CBO 2235-05)",
          "salario": 4800,
          "referencia": "Tabela do projeto (medias informadas pela pagina do curso UTFPR-PG)"
        }
      ],
      "cotas": [
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 27,
              "candidatos": 127,
              "notaMinima": 235.15
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 27,
              "candidatos": 114,
              "notaMinima": 220.6
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 27,
              "candidatos": 155,
              "notaMinima": 195.3
            }
          ]
        }
      ],
      "analise": "Em 2025 o curso ofertou 27 vagas para 127 inscritos (4.7 candidatos por vaga) no turno Integral. Em 2023 eram 27 vagas para 155 inscritos (5.74 candidatos por vaga). Os dados da UTFPR-PG disponiveis no projeto cobrem apenas a ampla concorrencia (2023-2025)."
    },
    {
      "id": 51,
      "nome": "Engenharia da Computação",
      "instituicao": "UTFPR",
      "grupo": "Engenharia da Computação",
      "pagina": "engenharia-da-computacao-utfpr.html",
      "modalidade": "Bacharelado - Manhã e Tarde",
      "salariosAtuais": [
        {
          "cargo": "Engenheiro de equipamentos em computação (CBO 2122-10)",
          "salario": 7800,
          "referencia": "Tabela do projeto (medias informadas pela pagina do curso UTFPR-PG)"
        }
      ],
      "cotas": [
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 44,
              "candidatos": 125,
              "notaMinima": 298.15
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 44,
              "candidatos": 112,
              "notaMinima": 284.5
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 44,
              "candidatos": 141,
              "notaMinima": 221.4
            }
          ]
        }
      ],
      "analise": "Em 2025 o curso ofertou 44 vagas para 125 inscritos (2.84 candidatos por vaga) no turno Manhã e Tarde. Em 2023 eram 44 vagas para 141 inscritos (3.2 candidatos por vaga). Os dados da UTFPR-PG disponiveis no projeto cobrem apenas a ampla concorrencia (2023-2025)."
    },
    {
      "id": 52,
      "nome": "Engenharia de Software",
      "instituicao": "UTFPR",
      "grupo": "Engenharia de Software",
      "pagina": "engenharia-de-software-utfpr.html",
      "modalidade": "Bacharelado - Manhã e Tarde",
      "salariosAtuais": [
        {
          "cargo": "Engenheiro de softwares computacionais (CBO 2122-05)",
          "salario": 7800,
          "referencia": "Tabela do projeto (medias informadas pela pagina do curso UTFPR-PG)"
        }
      ],
      "cotas": [
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 44,
              "candidatos": 125,
              "notaMinima": 298.15
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 44,
              "candidatos": 112,
              "notaMinima": 284.5
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 44,
              "candidatos": 141,
              "notaMinima": 221.4
            }
          ]
        }
      ],
      "analise": "Em 2025 o curso ofertou 44 vagas para 125 inscritos (2.84 candidatos por vaga) no turno Manhã e Tarde. Em 2023 eram 44 vagas para 141 inscritos (3.2 candidatos por vaga). Os dados da UTFPR-PG disponiveis no projeto cobrem apenas a ampla concorrencia (2023-2025)."
    },
    {
      "id": 53,
      "nome": "Pedagogia",
      "instituicao": "UTFPR",
      "grupo": "Pedagogia",
      "pagina": "pedagogia-utfpr.html",
      "modalidade": "Licenciatura - Noturno",
      "salariosAtuais": [
        {
          "cargo": "Pedagogo (CBO 2394-25)",
          "salario": 3800,
          "referencia": "Tabela do projeto (medias informadas pela pagina do curso UTFPR-PG)"
        }
      ],
      "cotas": [
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 19,
              "candidatos": 136,
              "notaMinima": 210.15
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 19,
              "candidatos": 121,
              "notaMinima": 195.2
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 19,
              "candidatos": 112,
              "notaMinima": 180.4
            }
          ]
        }
      ],
      "analise": "Em 2025 o curso ofertou 19 vagas para 136 inscritos (7.16 candidatos por vaga) no turno Noturno. Em 2023 eram 19 vagas para 112 inscritos (5.89 candidatos por vaga). Os dados da UTFPR-PG disponiveis no projeto cobrem apenas a ampla concorrencia (2023-2025)."
    },
    {
      "id": 54,
      "nome": "Psicologia",
      "instituicao": "UTFPR",
      "grupo": "Psicologia",
      "pagina": "psicologia-utfpr.html",
      "modalidade": "Bacharelado - Integral",
      "salariosAtuais": [
        {
          "cargo": "Psicólogo clínico (CBO 2515-10)",
          "salario": 4500,
          "referencia": "Tabela do projeto (medias informadas pela pagina do curso UTFPR-PG)"
        }
      ],
      "cotas": [
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 22,
              "candidatos": 527,
              "notaMinima": 622.05
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 22,
              "candidatos": 498,
              "notaMinima": 612.5
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 22,
              "candidatos": 633,
              "notaMinima": 585.4
            }
          ]
        }
      ],
      "analise": "Em 2025 o curso ofertou 22 vagas para 527 inscritos (23.95 candidatos por vaga) no turno Integral. Em 2023 eram 22 vagas para 633 inscritos (28.77 candidatos por vaga). Os dados da UTFPR-PG disponiveis no projeto cobrem apenas a ampla concorrencia (2023-2025)."
    },
    {
      "id": 55,
      "nome": "Análise e Desenvolvimento de Sistemas",
      "instituicao": "UTFPR",
      "grupo": "Análise e Desenvolvimento de Sistemas",
      "pagina": "analise-e-desenvolvimento-de-sistemas-utfpr.html",
      "modalidade": "Tecnologia - Noite",
      "salariosAtuais": [
        {
          "cargo": "Analista de desenvolvimento de sistemas (CBO 2124-05)",
          "salario": 8423.54,
          "referencia": "Portal Salário / CAGED - Brasil, regime CLT (consulta em 2026)"
        }
      ],
      "cotas": [
        {
          "ano": "2026",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 30,
              "candidatos": 308,
              "notaMinima": 663.24
            },
            {
              "tipo": "Escola pública",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 630.88
            },
            {
              "tipo": "Escola pública (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 427.94
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 420.59
            },
            {
              "tipo": "Escola pública - negros (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 454.9
            },
            {
              "tipo": "PcD",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 589.22
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 30,
              "candidatos": 315,
              "notaMinima": 627.451
            },
            {
              "tipo": "Escola pública",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 590.196
            },
            {
              "tipo": "Escola pública (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 303.922
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 391.667
            },
            {
              "tipo": "Escola pública - negros (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 387.745
            }
          ]
        },
        {
          "ano": "2024 (Inverno)",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 30,
              "candidatos": 185,
              "notaMinima": 454.9
            },
            {
              "tipo": "Escola pública",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 407.35
            },
            {
              "tipo": "Escola pública (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 293.63
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 264.22
            },
            {
              "tipo": "PcD",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 267.16
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 21,
              "candidatos": 264,
              "notaMinima": 579.9
            },
            {
              "tipo": "Escola pública",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 581.37
            },
            {
              "tipo": "Escola pública (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 418.14
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 520.1
            },
            {
              "tipo": "Escola pública - negros (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 401.47
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 21,
              "candidatos": 272,
              "notaMinima": 543.63
            },
            {
              "tipo": "Escola pública",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 518.14
            },
            {
              "tipo": "Escola pública (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 344.61
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 507.84
            },
            {
              "tipo": "Escola pública - negros (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 283.33
            }
          ]
        }
      ],
      "analise": "No vestibular 2026 o curso ofertou 30 vagas para 308 inscritos (10,27 candidatos por vaga). A menor nota da 1a chamada na ampla concorrência foi 663,24 pontos (escala de 0 a 1.000), contra 630,88 pontos na cota de escola pública. Na série 2023-2026 a relação candidato/vaga passou de 12,95 para 10,27. Vagas, inscritos e notas: estatisticas oficiais do Vestibular da UTFPR (relacao candidato/vaga e maior/menor nota da 1a chamada), campus Ponta Grossa."
    },
    {
      "id": 56,
      "nome": "Automação Industrial",
      "instituicao": "UTFPR",
      "grupo": "Automação Industrial",
      "pagina": "automacao-industrial-utfpr.html",
      "modalidade": "Tecnologia - Noite",
      "salariosAtuais": [
        {
          "cargo": "Técnico em automação industrial (CBO 3001-05)",
          "salario": 4253.75,
          "referencia": "Portal Salário / CAGED - Brasil, regime CLT (consulta em 2026)"
        }
      ],
      "cotas": [
        {
          "ano": "2026",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 22,
              "candidatos": 115,
              "notaMinima": 551.96
            },
            {
              "tipo": "Escola pública",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 478.92
            },
            {
              "tipo": "Escola pública (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 283.33
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 277.45
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 22,
              "candidatos": 106,
              "notaMinima": 455.882
            },
            {
              "tipo": "Escola pública",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 442.157
            },
            {
              "tipo": "Escola pública (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 252.941
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 341.177
            },
            {
              "tipo": "Escola pública - negros (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 315.196
            }
          ]
        },
        {
          "ano": "2024 (Inverno)",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 22,
              "candidatos": 79,
              "notaMinima": 350
            },
            {
              "tipo": "Escola pública",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 293.63
            },
            {
              "tipo": "Escola pública (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 333.33
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 129.41
            },
            {
              "tipo": "Escola pública - negros (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 244.12
            },
            {
              "tipo": "PcD",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 290.2
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 15,
              "candidatos": 79,
              "notaMinima": 453.43
            },
            {
              "tipo": "Escola pública",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 571.57
            },
            {
              "tipo": "Escola pública (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 300
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 463.73
            },
            {
              "tipo": "Escola pública - negros (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 280.88
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 21,
              "candidatos": 84,
              "notaMinima": 407.84
            },
            {
              "tipo": "Escola pública",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 295.1
            },
            {
              "tipo": "Escola pública (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 189.22
            },
            {
              "tipo": "Escola pública - negros (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 278.92
            }
          ]
        }
      ],
      "analise": "No vestibular 2026 o curso ofertou 22 vagas para 115 inscritos (5,23 candidatos por vaga). A menor nota da 1a chamada na ampla concorrência foi 551,96 pontos (escala de 0 a 1.000), contra 478,92 pontos na cota de escola pública. Na série 2023-2026 a relação candidato/vaga passou de 4,00 para 5,23. Vagas, inscritos e notas: estatisticas oficiais do Vestibular da UTFPR (relacao candidato/vaga e maior/menor nota da 1a chamada), campus Ponta Grossa."
    },
    {
      "id": 57,
      "nome": "Ciência da Computação",
      "instituicao": "UTFPR",
      "grupo": "Ciência da Computação",
      "pagina": "ciencia-da-computacao-utfpr.html",
      "modalidade": "Bacharelado - Manhã e Tarde",
      "salariosAtuais": [
        {
          "cargo": "Analista de desenvolvimento de sistemas (CBO 2124-05)",
          "salario": 8423.54,
          "referencia": "Portal Salário / CAGED - Brasil, regime CLT (consulta em 2026)"
        }
      ],
      "cotas": [
        {
          "ano": "2026",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 44,
              "candidatos": 269,
              "notaMinima": 685.29
            },
            {
              "tipo": "Escola pública",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 605.88
            },
            {
              "tipo": "Escola pública (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 320.1
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 443.63
            },
            {
              "tipo": "PcD",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 471.08
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 44,
              "candidatos": 264,
              "notaMinima": 650.49
            },
            {
              "tipo": "Escola pública",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 542.157
            },
            {
              "tipo": "Escola pública (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 322.059
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 311.765
            }
          ]
        },
        {
          "ano": "2024 (Inverno)",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 40,
              "candidatos": 149,
              "notaMinima": 538.73
            },
            {
              "tipo": "Escola pública",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 333.82
            },
            {
              "tipo": "Escola pública (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 307.84
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 31,
              "candidatos": 259,
              "notaMinima": 646.57
            },
            {
              "tipo": "Escola pública",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 620.59
            },
            {
              "tipo": "Escola pública (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 363.73
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 534.31
            },
            {
              "tipo": "Escola pública - negros (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 338.24
            },
            {
              "tipo": "PcD",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 519.61
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 31,
              "candidatos": 269,
              "notaMinima": 594.61
            },
            {
              "tipo": "Escola pública",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 493.14
            },
            {
              "tipo": "Escola pública (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 368.63
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 522.06
            },
            {
              "tipo": "Escola pública - negros (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 237.25
            }
          ]
        }
      ],
      "analise": "No vestibular 2026 o curso ofertou 44 vagas para 269 inscritos (6,11 candidatos por vaga). A menor nota da 1a chamada na ampla concorrência foi 685,29 pontos (escala de 0 a 1.000), contra 605,88 pontos na cota de escola pública. Na série 2023-2026 a relação candidato/vaga passou de 8,68 para 6,11. Vagas, inscritos e notas: estatisticas oficiais do Vestibular da UTFPR (relacao candidato/vaga e maior/menor nota da 1a chamada), campus Ponta Grossa."
    },
    {
      "id": 58,
      "nome": "Ciências Biológicas",
      "instituicao": "UTFPR",
      "grupo": "Ciências Biológicas",
      "pagina": "ciencias-biologicas-utfpr.html",
      "modalidade": "Licenciatura - Tarde e Noite",
      "salariosAtuais": [
        {
          "cargo": "Professor de biologia no ensino médio (CBO 2321-10)",
          "salario": 4639.87,
          "referencia": "Portal Salário / CAGED - Brasil, regime CLT (consulta em 2026)"
        },
        {
          "cargo": "Biólogo (CBO 2211-05)",
          "salario": 4396.12,
          "referencia": "Portal Salário / CAGED - Brasil, regime CLT (consulta em 2026)"
        }
      ],
      "cotas": [
        {
          "ano": "2026",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 30,
              "candidatos": 87,
              "notaMinima": 596.21
            },
            {
              "tipo": "Escola pública",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 458.33
            },
            {
              "tipo": "Escola pública (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 365.15
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 451.52
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 31,
              "candidatos": 66,
              "notaMinima": 475
            },
            {
              "tipo": "Escola pública",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 331.818
            },
            {
              "tipo": "Escola pública (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 299.242
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 323.485
            },
            {
              "tipo": "Escola pública - negros (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 487.879
            }
          ]
        },
        {
          "ano": "2024 (Inverno)",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 44,
              "candidatos": 61,
              "notaMinima": 249.24
            },
            {
              "tipo": "Escola pública",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 292.42
            },
            {
              "tipo": "Escola pública (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 218.94
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 31,
              "candidatos": 71,
              "notaMinima": 418.18
            },
            {
              "tipo": "Escola pública",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 418.94
            },
            {
              "tipo": "Escola pública (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 326.52
            },
            {
              "tipo": "PcD",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 668.94
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 31,
              "candidatos": 72,
              "notaMinima": 490.15
            },
            {
              "tipo": "Escola pública",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 332.58
            },
            {
              "tipo": "Escola pública (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 234.09
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 340.15
            }
          ]
        }
      ],
      "analise": "No vestibular 2026 o curso ofertou 30 vagas para 87 inscritos (2,90 candidatos por vaga). A menor nota da 1a chamada na ampla concorrência foi 596,21 pontos (escala de 0 a 1.000), contra 458,33 pontos na cota de escola pública. Na série 2023-2026 a relação candidato/vaga passou de 2,32 para 2,90. Vagas, inscritos e notas: estatisticas oficiais do Vestibular da UTFPR (relacao candidato/vaga e maior/menor nota da 1a chamada), campus Ponta Grossa."
    },
    {
      "id": 59,
      "nome": "Engenharia de Bioprocessos e Biotecnologia",
      "instituicao": "UTFPR",
      "grupo": "Engenharia de Bioprocessos e Biotecnologia",
      "pagina": "engenharia-de-bioprocessos-e-biotecnologia-utfpr.html",
      "modalidade": "Bacharelado - Manhã e Tarde",
      "salariosAtuais": [
        {
          "cargo": "Biotecnologista (CBO 2011-10)",
          "salario": 7270.57,
          "referencia": "Portal Salário / CAGED - Brasil, regime CLT (consulta em 2026)"
        }
      ],
      "cotas": [
        {
          "ano": "2026",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 22,
              "candidatos": 158,
              "notaMinima": 755.83
            },
            {
              "tipo": "Escola pública",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 553.75
            },
            {
              "tipo": "Escola pública (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 280.42
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 367.5
            },
            {
              "tipo": "Escola pública - negros (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 500.83
            },
            {
              "tipo": "PcD",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 578.33
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 31,
              "candidatos": 136,
              "notaMinima": 644.583
            },
            {
              "tipo": "Escola pública",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 451.667
            },
            {
              "tipo": "Escola pública (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 347.917
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 368.75
            }
          ]
        },
        {
          "ano": "2024 (Inverno)",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 44,
              "candidatos": 66,
              "notaMinima": 226.67
            },
            {
              "tipo": "Escola pública",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 226.67
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 31,
              "candidatos": 116,
              "notaMinima": 548.33
            },
            {
              "tipo": "Escola pública",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 424.58
            },
            {
              "tipo": "Escola pública (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 307.5
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 386.25
            },
            {
              "tipo": "Escola pública - negros (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 589.58
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 31,
              "candidatos": 106,
              "notaMinima": 461.67
            },
            {
              "tipo": "Escola pública",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 284.58
            },
            {
              "tipo": "Escola pública (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 359.17
            }
          ]
        }
      ],
      "analise": "No vestibular 2026 o curso ofertou 22 vagas para 158 inscritos (7,18 candidatos por vaga). A menor nota da 1a chamada na ampla concorrência foi 755,83 pontos (escala de 0 a 1.000), contra 553,75 pontos na cota de escola pública. Na série 2023-2026 a relação candidato/vaga passou de 3,42 para 7,18. Vagas, inscritos e notas: estatisticas oficiais do Vestibular da UTFPR (relacao candidato/vaga e maior/menor nota da 1a chamada), campus Ponta Grossa."
    },
    {
      "id": 60,
      "nome": "Engenharia de Produção",
      "instituicao": "UTFPR",
      "grupo": "Engenharia de Produção",
      "pagina": "engenharia-de-producao-utfpr.html",
      "modalidade": "Bacharelado - Manhã e Tarde",
      "salariosAtuais": [
        {
          "cargo": "Engenheiro de produção (CBO 2149-05)",
          "salario": 11373.16,
          "referencia": "Portal Salário / CAGED - Brasil, regime CLT (consulta em 2026)"
        }
      ],
      "cotas": [
        {
          "ano": "2026",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 22,
              "candidatos": 126,
              "notaMinima": 660.29
            },
            {
              "tipo": "Escola pública",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 453.92
            },
            {
              "tipo": "Escola pública (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 367.65
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 308.82
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 31,
              "candidatos": 80,
              "notaMinima": 499.02
            },
            {
              "tipo": "Escola pública",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 291.176
            },
            {
              "tipo": "Escola pública (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 366.176
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 362.255
            }
          ]
        },
        {
          "ano": "2024 (Inverno)",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 44,
              "candidatos": 62,
              "notaMinima": 230.39
            },
            {
              "tipo": "Escola pública",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 229.41
            },
            {
              "tipo": "Escola pública (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 193.63
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 31,
              "candidatos": 89,
              "notaMinima": 538.24
            },
            {
              "tipo": "Escola pública",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 353.92
            },
            {
              "tipo": "Escola pública (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 272.06
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 241.18
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 31,
              "candidatos": 83,
              "notaMinima": 434.31
            },
            {
              "tipo": "Escola pública",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 243.63
            },
            {
              "tipo": "Escola pública (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 301.96
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 323.04
            },
            {
              "tipo": "PcD",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 403.92
            }
          ]
        }
      ],
      "analise": "No vestibular 2026 o curso ofertou 22 vagas para 126 inscritos (5,73 candidatos por vaga). A menor nota da 1a chamada na ampla concorrência foi 660,29 pontos (escala de 0 a 1.000), contra 453,92 pontos na cota de escola pública. Na série 2023-2026 a relação candidato/vaga passou de 2,68 para 5,73. Vagas, inscritos e notas: estatisticas oficiais do Vestibular da UTFPR (relacao candidato/vaga e maior/menor nota da 1a chamada), campus Ponta Grossa."
    },
    {
      "id": 61,
      "nome": "Engenharia Elétrica",
      "instituicao": "UTFPR",
      "grupo": "Engenharia Elétrica",
      "pagina": "engenharia-eletrica-utfpr.html",
      "modalidade": "Bacharelado - Manhã e Tarde",
      "salariosAtuais": [
        {
          "cargo": "Engenheiro eletricista (CBO 2143-05)",
          "salario": 11141.15,
          "referencia": "Portal Salário / CAGED - Brasil, regime CLT (consulta em 2026)"
        }
      ],
      "cotas": [
        {
          "ano": "2026",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 33,
              "candidatos": 93,
              "notaMinima": 602.94
            },
            {
              "tipo": "Escola pública",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 246.57
            },
            {
              "tipo": "Escola pública (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 399.51
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 31,
              "candidatos": 101,
              "notaMinima": 602.451
            },
            {
              "tipo": "Escola pública",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 431.863
            },
            {
              "tipo": "Escola pública (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 281.373
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 339.216
            }
          ]
        },
        {
          "ano": "2024 (Inverno)",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 44,
              "candidatos": 54,
              "notaMinima": 252.45
            },
            {
              "tipo": "Escola pública",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 205.88
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 31,
              "candidatos": 79,
              "notaMinima": 481.37
            },
            {
              "tipo": "Escola pública",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 391.18
            },
            {
              "tipo": "Escola pública (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 371.08
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 424.51
            },
            {
              "tipo": "Escola pública - negros (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 371.57
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 31,
              "candidatos": 63,
              "notaMinima": 383.33
            },
            {
              "tipo": "Escola pública",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 315.2
            },
            {
              "tipo": "Escola pública (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 323.53
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 292.65
            },
            {
              "tipo": "Escola pública - negros (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 342.16
            }
          ]
        }
      ],
      "analise": "No vestibular 2026 o curso ofertou 33 vagas para 93 inscritos (2,82 candidatos por vaga). A menor nota da 1a chamada na ampla concorrência foi 602,94 pontos (escala de 0 a 1.000), contra 246,57 pontos na cota de escola pública. Na série 2023-2026 a relação candidato/vaga passou de 2,03 para 2,82. Vagas, inscritos e notas: estatisticas oficiais do Vestibular da UTFPR (relacao candidato/vaga e maior/menor nota da 1a chamada), campus Ponta Grossa."
    },
    {
      "id": 62,
      "nome": "Engenharia Mecânica",
      "instituicao": "UTFPR",
      "grupo": "Engenharia Mecânica",
      "pagina": "engenharia-mecanica-utfpr.html",
      "modalidade": "Bacharelado - Manhã e Tarde",
      "salariosAtuais": [
        {
          "cargo": "Engenheiro mecânico (CBO 2144-05)",
          "salario": 11703.79,
          "referencia": "Portal Salário / CAGED - Brasil, regime CLT (consulta em 2026)"
        }
      ],
      "cotas": [
        {
          "ano": "2026",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 44,
              "candidatos": 225,
              "notaMinima": 658.82
            },
            {
              "tipo": "Escola pública",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 507.84
            },
            {
              "tipo": "Escola pública (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 279.41
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 341.67
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 44,
              "candidatos": 171,
              "notaMinima": 575
            },
            {
              "tipo": "Escola pública",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 428.431
            },
            {
              "tipo": "Escola pública (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 264.706
            }
          ]
        },
        {
          "ano": "2024 (Inverno)",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 44,
              "candidatos": 111,
              "notaMinima": 431.86
            },
            {
              "tipo": "Escola pública",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 207.35
            },
            {
              "tipo": "Escola pública (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 206.86
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 268.63
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 31,
              "candidatos": 183,
              "notaMinima": 570.1
            },
            {
              "tipo": "Escola pública",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 498.04
            },
            {
              "tipo": "Escola pública (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 260.78
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 340.69
            },
            {
              "tipo": "PcD",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 499.51
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 31,
              "candidatos": 113,
              "notaMinima": 534.31
            },
            {
              "tipo": "Escola pública",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 348.04
            },
            {
              "tipo": "Escola pública (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 303.43
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 231.37
            },
            {
              "tipo": "Escola pública - negros (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 366.18
            }
          ]
        }
      ],
      "analise": "No vestibular 2026 o curso ofertou 44 vagas para 225 inscritos (5,11 candidatos por vaga). A menor nota da 1a chamada na ampla concorrência foi 658,82 pontos (escala de 0 a 1.000), contra 507,84 pontos na cota de escola pública. Na série 2023-2026 a relação candidato/vaga passou de 3,65 para 5,11. Vagas, inscritos e notas: estatisticas oficiais do Vestibular da UTFPR (relacao candidato/vaga e maior/menor nota da 1a chamada), campus Ponta Grossa."
    },
    {
      "id": 63,
      "nome": "Engenharia Química",
      "instituicao": "UTFPR",
      "grupo": "Engenharia Química",
      "pagina": "engenharia-quimica-utfpr.html",
      "modalidade": "Bacharelado - Manhã e Tarde",
      "salariosAtuais": [
        {
          "cargo": "Engenheiro químico (CBO 2145-05)",
          "salario": 11791.18,
          "referencia": "Portal Salário / CAGED - Brasil, regime CLT (consulta em 2026)"
        }
      ],
      "cotas": [
        {
          "ano": "2026",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 33,
              "candidatos": 180,
              "notaMinima": 702.08
            },
            {
              "tipo": "Escola pública",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 550
            },
            {
              "tipo": "Escola pública (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 400.83
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 597.08
            },
            {
              "tipo": "PcD",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 545
            }
          ]
        },
        {
          "ano": "2025",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 33,
              "candidatos": 124,
              "notaMinima": 633.75
            },
            {
              "tipo": "Escola pública",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 435.833
            },
            {
              "tipo": "Escola pública (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 306.25
            },
            {
              "tipo": "PcD",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 520.833
            }
          ]
        },
        {
          "ano": "2024 (Inverno)",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 44,
              "candidatos": 66,
              "notaMinima": 379.17
            },
            {
              "tipo": "Escola pública",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 160.42
            },
            {
              "tipo": "Escola pública (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 272.08
            }
          ]
        },
        {
          "ano": "2024",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 31,
              "candidatos": 131,
              "notaMinima": 600.42
            },
            {
              "tipo": "Escola pública",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 418.33
            },
            {
              "tipo": "Escola pública (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 307.92
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 365.42
            }
          ]
        },
        {
          "ano": "2023",
          "tipoCota": [
            {
              "tipo": "Ampla concorrência",
              "vagas": 31,
              "candidatos": 100,
              "notaMinima": 498.33
            },
            {
              "tipo": "Escola pública",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 322.5
            },
            {
              "tipo": "Escola pública (baixa renda)",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 299.17
            },
            {
              "tipo": "Escola pública - negros",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 425.42
            },
            {
              "tipo": "PcD",
              "vagas": null,
              "candidatos": null,
              "notaMinima": 326.67
            }
          ]
        }
      ],
      "analise": "No vestibular 2026 o curso ofertou 33 vagas para 180 inscritos (5,45 candidatos por vaga). A menor nota da 1a chamada na ampla concorrência foi 702,08 pontos (escala de 0 a 1.000), contra 550,00 pontos na cota de escola pública. Na série 2023-2026 a relação candidato/vaga passou de 3,23 para 5,45. Vagas, inscritos e notas: estatisticas oficiais do Vestibular da UTFPR (relacao candidato/vaga e maior/menor nota da 1a chamada), campus Ponta Grossa."
    }
  ]
};

if (typeof window !== 'undefined') window.db = db;
if (typeof module !== 'undefined' && module.exports) module.exports = { db };
