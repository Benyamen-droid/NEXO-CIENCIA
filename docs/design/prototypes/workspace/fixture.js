const NEXO_FIXTURE = {
  "label": "Corpus sintético — no corresponde a investigaciones reales",
  "method": "TF-IDF/coseno sobre palabras de ejemplo; posiciones esquemáticas por grupo",
  "themes": [
    {
      "id": "datos",
      "label": "Datos y recuperación",
      "color": "#397c92",
      "x": -2.5,
      "y": 1.25
    },
    {
      "id": "redes",
      "label": "Grafos y relaciones",
      "color": "#8e6eaa",
      "x": 2.05,
      "y": 1.54
    },
    {
      "id": "analisis",
      "label": "Análisis de textos",
      "color": "#44936b",
      "x": -1.9,
      "y": -1.75
    },
    {
      "id": "vis",
      "label": "Visualización e interacción",
      "color": "#c17a42",
      "x": 2.65,
      "y": -1.4
    }
  ],
  "documents": [
    {
      "id": "DEMO-01",
      "title": "Índice invertido de documentos",
      "theme": "datos",
      "year": 2020,
      "keywords": [
        "texto",
        "búsqueda",
        "términos",
        "documentos",
        "índice"
      ],
      "x": -1.88,
      "y": 1.25,
      "note": "Ficha sintética para evaluar navegación; no es una publicación."
    },
    {
      "id": "DEMO-02",
      "title": "Búsqueda por prefijo y Trie",
      "theme": "datos",
      "year": 2021,
      "keywords": [
        "búsqueda",
        "términos",
        "prefijo",
        "trie",
        "texto"
      ],
      "x": -2.135,
      "y": 1.8822,
      "note": "Ficha sintética para evaluar navegación; no es una publicación."
    },
    {
      "id": "DEMO-03",
      "title": "Recuperación y relevancia de texto",
      "theme": "datos",
      "year": 2022,
      "keywords": [
        "texto",
        "búsqueda",
        "documentos",
        "relevancia",
        "índice"
      ],
      "x": -2.81,
      "y": 1.7869,
      "note": "Ficha sintética para evaluar navegación; no es una publicación."
    },
    {
      "id": "DEMO-04",
      "title": "Deduplicación mediante tablas hash",
      "theme": "datos",
      "year": 2023,
      "keywords": [
        "documentos",
        "índice",
        "hash",
        "datos",
        "duplicados"
      ],
      "x": -3.23,
      "y": 1.25,
      "note": "Ficha sintética para evaluar navegación; no es una publicación."
    },
    {
      "id": "DEMO-05",
      "title": "Facetas de búsqueda bibliográfica",
      "theme": "datos",
      "year": 2024,
      "keywords": [
        "búsqueda",
        "documentos",
        "términos",
        "filtros",
        "índice"
      ],
      "x": -2.81,
      "y": 0.7131,
      "note": "Ficha sintética para evaluar navegación; no es una publicación."
    },
    {
      "id": "DEMO-06",
      "title": "Comparación de índices y vectores",
      "theme": "datos",
      "year": 2025,
      "keywords": [
        "texto",
        "búsqueda",
        "documentos",
        "vectores",
        "términos"
      ],
      "x": -2.135,
      "y": 0.6178,
      "note": "Ficha sintética para evaluar navegación; no es una publicación."
    },
    {
      "id": "DEMO-07",
      "title": "Recorrido BFS de una red",
      "theme": "redes",
      "year": 2020,
      "keywords": [
        "grafos",
        "nodos",
        "aristas",
        "recorrido",
        "búsqueda",
        "bfs"
      ],
      "x": 2.6459,
      "y": 1.7113,
      "note": "Ficha sintética para evaluar navegación; no es una publicación."
    },
    {
      "id": "DEMO-08",
      "title": "DFS en grafos dirigidos",
      "theme": "redes",
      "year": 2021,
      "keywords": [
        "grafos",
        "nodos",
        "aristas",
        "recorrido",
        "dfs"
      ],
      "x": 2.2261,
      "y": 2.2484,
      "note": "Ficha sintética para evaluar navegación; no es una publicación."
    },
    {
      "id": "DEMO-09",
      "title": "Listas de adyacencia ponderadas",
      "theme": "redes",
      "year": 2022,
      "keywords": [
        "grafos",
        "nodos",
        "aristas",
        "pesos",
        "adyacencia"
      ],
      "x": 1.6037,
      "y": 1.9704,
      "note": "Ficha sintética para evaluar navegación; no es una publicación."
    },
    {
      "id": "DEMO-10",
      "title": "Vecindarios de similitud",
      "theme": "redes",
      "year": 2023,
      "keywords": [
        "grafos",
        "nodos",
        "aristas",
        "similitud",
        "vectores"
      ],
      "x": 1.3484,
      "y": 1.3383,
      "note": "Ficha sintética para evaluar navegación; no es una publicación."
    },
    {
      "id": "DEMO-11",
      "title": "Exploración de componentes",
      "theme": "redes",
      "year": 2024,
      "keywords": [
        "grafos",
        "nodos",
        "recorrido",
        "componentes",
        "adyacencia"
      ],
      "x": 1.9005,
      "y": 0.9383,
      "note": "Ficha sintética para evaluar navegación; no es una publicación."
    },
    {
      "id": "DEMO-12",
      "title": "Colas de prioridad para vecinos",
      "theme": "redes",
      "year": 2025,
      "keywords": [
        "grafos",
        "pesos",
        "búsqueda",
        "vecinos",
        "prioridad"
      ],
      "x": 2.5755,
      "y": 1.0333,
      "note": "Ficha sintética para evaluar navegación; no es una publicación."
    },
    {
      "id": "DEMO-13",
      "title": "Vectores dispersos de documentos",
      "theme": "analisis",
      "year": 2020,
      "keywords": [
        "texto",
        "vectores",
        "documentos",
        "términos",
        "tfidf"
      ],
      "x": -1.3747,
      "y": -1.4207,
      "note": "Ficha sintética para evaluar navegación; no es una publicación."
    },
    {
      "id": "DEMO-14",
      "title": "Similitud del coseno",
      "theme": "analisis",
      "year": 2021,
      "keywords": [
        "texto",
        "vectores",
        "similitud",
        "términos",
        "coseno"
      ],
      "x": -1.9266,
      "y": -1.0205,
      "note": "Ficha sintética para evaluar navegación; no es una publicación."
    },
    {
      "id": "DEMO-15",
      "title": "Ponderación TF-IDF",
      "theme": "analisis",
      "year": 2022,
      "keywords": [
        "texto",
        "vectores",
        "documentos",
        "términos",
        "tfidf"
      ],
      "x": -2.4479,
      "y": -1.4597,
      "note": "Ficha sintética para evaluar navegación; no es una publicación."
    },
    {
      "id": "DEMO-16",
      "title": "Selección de términos relevantes",
      "theme": "analisis",
      "year": 2023,
      "keywords": [
        "texto",
        "documentos",
        "términos",
        "relevancia",
        "tfidf"
      ],
      "x": -2.5185,
      "y": -2.1378,
      "note": "Ficha sintética para evaluar navegación; no es una publicación."
    },
    {
      "id": "DEMO-17",
      "title": "Comparación de textos breves",
      "theme": "analisis",
      "year": 2024,
      "keywords": [
        "texto",
        "documentos",
        "vectores",
        "similitud",
        "coseno"
      ],
      "x": -1.8774,
      "y": -2.3696,
      "note": "Ficha sintética para evaluar navegación; no es una publicación."
    },
    {
      "id": "DEMO-18",
      "title": "Agrupación temática de ejemplos",
      "theme": "analisis",
      "year": 2025,
      "keywords": [
        "texto",
        "vectores",
        "similitud",
        "agrupación",
        "términos"
      ],
      "x": -1.2549,
      "y": -2.0918,
      "note": "Ficha sintética para evaluar navegación; no es una publicación."
    },
    {
      "id": "DEMO-19",
      "title": "Mapa temático de documentos",
      "theme": "vis",
      "year": 2020,
      "keywords": [
        "mapa",
        "visualización",
        "documentos",
        "agrupación",
        "nodos"
      ],
      "x": 3.0638,
      "y": -0.9383,
      "note": "Ficha sintética para evaluar navegación; no es una publicación."
    },
    {
      "id": "DEMO-20",
      "title": "Selección coordinada de vistas",
      "theme": "vis",
      "year": 2021,
      "keywords": [
        "mapa",
        "visualización",
        "nodos",
        "interacción",
        "selección"
      ],
      "x": 2.4229,
      "y": -0.7062,
      "note": "Ficha sintética para evaluar navegación; no es una publicación."
    },
    {
      "id": "DEMO-21",
      "title": "Cronología de documentos",
      "theme": "vis",
      "year": 2022,
      "keywords": [
        "mapa",
        "visualización",
        "documentos",
        "tiempo",
        "filtros"
      ],
      "x": 2.0433,
      "y": -1.2725,
      "note": "Ficha sintética para evaluar navegación; no es una publicación."
    },
    {
      "id": "DEMO-22",
      "title": "Zoom y navegación de redes",
      "theme": "vis",
      "year": 2023,
      "keywords": [
        "mapa",
        "visualización",
        "grafos",
        "nodos",
        "interacción"
      ],
      "x": 2.1628,
      "y": -1.9436,
      "note": "Ficha sintética para evaluar navegación; no es una publicación."
    },
    {
      "id": "DEMO-23",
      "title": "Leyendas de relaciones ponderadas",
      "theme": "vis",
      "year": 2024,
      "keywords": [
        "visualización",
        "grafos",
        "aristas",
        "pesos",
        "leyendas"
      ],
      "x": 2.8429,
      "y": -1.9892,
      "note": "Ficha sintética para evaluar navegación; no es una publicación."
    },
    {
      "id": "DEMO-24",
      "title": "Exploración accesible de resultados",
      "theme": "vis",
      "year": 2025,
      "keywords": [
        "visualización",
        "búsqueda",
        "documentos",
        "interacción",
        "lista"
      ],
      "x": 3.3644,
      "y": -1.5502,
      "note": "Ficha sintética para evaluar navegación; no es una publicación."
    }
  ],
  "edges": [
    {
      "source": "DEMO-01",
      "target": "DEMO-02",
      "weight": 0.4069,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "búsqueda",
        "texto",
        "términos"
      ]
    },
    {
      "source": "DEMO-01",
      "target": "DEMO-03",
      "weight": 0.7225,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "búsqueda",
        "documentos",
        "texto",
        "índice"
      ]
    },
    {
      "source": "DEMO-01",
      "target": "DEMO-05",
      "weight": 0.7328,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "búsqueda",
        "documentos",
        "términos",
        "índice"
      ]
    },
    {
      "source": "DEMO-01",
      "target": "DEMO-06",
      "weight": 0.7093,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "búsqueda",
        "documentos",
        "texto",
        "términos"
      ]
    },
    {
      "source": "DEMO-01",
      "target": "DEMO-13",
      "weight": 0.4532,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "documentos",
        "texto",
        "términos"
      ]
    },
    {
      "source": "DEMO-01",
      "target": "DEMO-15",
      "weight": 0.4532,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "documentos",
        "texto",
        "términos"
      ]
    },
    {
      "source": "DEMO-01",
      "target": "DEMO-16",
      "weight": 0.4085,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "documentos",
        "texto",
        "términos"
      ]
    },
    {
      "source": "DEMO-02",
      "target": "DEMO-06",
      "weight": 0.4308,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "búsqueda",
        "texto",
        "términos"
      ]
    },
    {
      "source": "DEMO-03",
      "target": "DEMO-05",
      "weight": 0.5075,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "búsqueda",
        "documentos",
        "índice"
      ]
    },
    {
      "source": "DEMO-03",
      "target": "DEMO-06",
      "weight": 0.4577,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "búsqueda",
        "documentos",
        "texto"
      ]
    },
    {
      "source": "DEMO-03",
      "target": "DEMO-16",
      "weight": 0.583,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "documentos",
        "relevancia",
        "texto"
      ]
    },
    {
      "source": "DEMO-05",
      "target": "DEMO-06",
      "weight": 0.4707,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "búsqueda",
        "documentos",
        "términos"
      ]
    },
    {
      "source": "DEMO-05",
      "target": "DEMO-21",
      "weight": 0.3949,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "documentos",
        "filtros"
      ]
    },
    {
      "source": "DEMO-06",
      "target": "DEMO-13",
      "weight": 0.7058,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "documentos",
        "texto",
        "términos",
        "vectores"
      ]
    },
    {
      "source": "DEMO-06",
      "target": "DEMO-14",
      "weight": 0.5087,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "texto",
        "términos",
        "vectores"
      ]
    },
    {
      "source": "DEMO-06",
      "target": "DEMO-15",
      "weight": 0.7058,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "documentos",
        "texto",
        "términos",
        "vectores"
      ]
    },
    {
      "source": "DEMO-06",
      "target": "DEMO-16",
      "weight": 0.4325,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "documentos",
        "texto",
        "términos"
      ]
    },
    {
      "source": "DEMO-06",
      "target": "DEMO-17",
      "weight": 0.4755,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "documentos",
        "texto",
        "vectores"
      ]
    },
    {
      "source": "DEMO-06",
      "target": "DEMO-18",
      "weight": 0.5087,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "texto",
        "términos",
        "vectores"
      ]
    },
    {
      "source": "DEMO-07",
      "target": "DEMO-08",
      "weight": 0.6051,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "aristas",
        "grafos",
        "nodos",
        "recorrido"
      ]
    },
    {
      "source": "DEMO-07",
      "target": "DEMO-09",
      "weight": 0.4013,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "aristas",
        "grafos",
        "nodos"
      ]
    },
    {
      "source": "DEMO-07",
      "target": "DEMO-10",
      "weight": 0.4487,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "aristas",
        "grafos",
        "nodos"
      ]
    },
    {
      "source": "DEMO-07",
      "target": "DEMO-11",
      "weight": 0.4209,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "grafos",
        "nodos",
        "recorrido"
      ]
    },
    {
      "source": "DEMO-08",
      "target": "DEMO-09",
      "weight": 0.4244,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "aristas",
        "grafos",
        "nodos"
      ]
    },
    {
      "source": "DEMO-08",
      "target": "DEMO-10",
      "weight": 0.4745,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "aristas",
        "grafos",
        "nodos"
      ]
    },
    {
      "source": "DEMO-08",
      "target": "DEMO-11",
      "weight": 0.4451,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "grafos",
        "nodos",
        "recorrido"
      ]
    },
    {
      "source": "DEMO-09",
      "target": "DEMO-10",
      "weight": 0.4942,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "aristas",
        "grafos",
        "nodos"
      ]
    },
    {
      "source": "DEMO-09",
      "target": "DEMO-11",
      "weight": 0.5126,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "adyacencia",
        "grafos",
        "nodos"
      ]
    },
    {
      "source": "DEMO-09",
      "target": "DEMO-23",
      "weight": 0.5348,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "aristas",
        "grafos",
        "pesos"
      ]
    },
    {
      "source": "DEMO-10",
      "target": "DEMO-14",
      "weight": 0.4257,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "similitud",
        "vectores"
      ]
    },
    {
      "source": "DEMO-10",
      "target": "DEMO-17",
      "weight": 0.433,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "similitud",
        "vectores"
      ]
    },
    {
      "source": "DEMO-10",
      "target": "DEMO-18",
      "weight": 0.4257,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "similitud",
        "vectores"
      ]
    },
    {
      "source": "DEMO-13",
      "target": "DEMO-14",
      "weight": 0.4617,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "texto",
        "términos",
        "vectores"
      ]
    },
    {
      "source": "DEMO-13",
      "target": "DEMO-15",
      "weight": 1.0,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "documentos",
        "texto",
        "tfidf",
        "términos",
        "vectores"
      ]
    },
    {
      "source": "DEMO-13",
      "target": "DEMO-16",
      "weight": 0.7165,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "documentos",
        "texto",
        "tfidf",
        "términos"
      ]
    },
    {
      "source": "DEMO-13",
      "target": "DEMO-17",
      "weight": 0.4315,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "documentos",
        "texto",
        "vectores"
      ]
    },
    {
      "source": "DEMO-13",
      "target": "DEMO-18",
      "weight": 0.4617,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "texto",
        "términos",
        "vectores"
      ]
    },
    {
      "source": "DEMO-14",
      "target": "DEMO-15",
      "weight": 0.4617,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "texto",
        "términos",
        "vectores"
      ]
    },
    {
      "source": "DEMO-14",
      "target": "DEMO-17",
      "weight": 0.8842,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "coseno",
        "similitud",
        "texto",
        "vectores"
      ]
    },
    {
      "source": "DEMO-14",
      "target": "DEMO-18",
      "weight": 0.6537,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "similitud",
        "texto",
        "términos",
        "vectores"
      ]
    },
    {
      "source": "DEMO-15",
      "target": "DEMO-16",
      "weight": 0.7165,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "documentos",
        "texto",
        "tfidf",
        "términos"
      ]
    },
    {
      "source": "DEMO-15",
      "target": "DEMO-17",
      "weight": 0.4315,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "documentos",
        "texto",
        "vectores"
      ]
    },
    {
      "source": "DEMO-15",
      "target": "DEMO-18",
      "weight": 0.4617,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "texto",
        "términos",
        "vectores"
      ]
    },
    {
      "source": "DEMO-17",
      "target": "DEMO-18",
      "weight": 0.532,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "similitud",
        "texto",
        "vectores"
      ]
    },
    {
      "source": "DEMO-19",
      "target": "DEMO-20",
      "weight": 0.4976,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "mapa",
        "nodos",
        "visualización"
      ]
    },
    {
      "source": "DEMO-19",
      "target": "DEMO-21",
      "weight": 0.4535,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "documentos",
        "mapa",
        "visualización"
      ]
    },
    {
      "source": "DEMO-19",
      "target": "DEMO-22",
      "weight": 0.5665,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "mapa",
        "nodos",
        "visualización"
      ]
    },
    {
      "source": "DEMO-20",
      "target": "DEMO-22",
      "weight": 0.7509,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "interacción",
        "mapa",
        "nodos",
        "visualización"
      ]
    },
    {
      "source": "DEMO-20",
      "target": "DEMO-24",
      "weight": 0.3832,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "interacción",
        "visualización"
      ]
    },
    {
      "source": "DEMO-21",
      "target": "DEMO-22",
      "weight": 0.3715,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "mapa",
        "visualización"
      ]
    },
    {
      "source": "DEMO-22",
      "target": "DEMO-24",
      "weight": 0.4363,
      "type": "synthetic_tfidf_cosine",
      "shared": [
        "interacción",
        "visualización"
      ]
    }
  ]
};
