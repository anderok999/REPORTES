const DiccionarioReportes = {
    "embarancamiento": {
        titulo: "Accidente de Tránsito (Embarancamiento)",
        campos: [
            { id: "hora", label: "HORA DEL HECHO", tipo: "text", width: "half" },
            { id: "fecha", label: "FECHA DEL HECHO", tipo: "text", width: "half" },
            { id: "lugar", label: "LUGAR DEL HECHO", tipo: "text", width: "full" },
            { id: "gps", label: "UBICACIÓN (Coordenadas)", tipo: "text", width: "full" },
            { id: "bloque_oficiales", width: "full" }, 
            { id: "conductor", label: "CONDUCTOR", tipo: "textarea", width: "full" },
            { id: "vehiculo", label: "VEHÍCULO PROTAGONISTA", tipo: "textarea", width: "full" },
            { id: "detalle", label: "BREVE DETALLE DEL HECHO", tipo: "textarea", width: "full" }
        ],
        formato: (d) => `*COMANDO DEPARTAMENTAL DE POLICIA LA PAZ*
*ESTACIÓN POLICIAL INTEGRAL LA MERCED*
*PLAN PILOTO*

*NATURALEZA DEL HECHO:* Accidente de Tránsito (embarancamiento)

*HORA DEL HECHO:* ${d.hora} aprox.
*FECHA DEL HECHO:* ${d.fecha}
*LUGAR DEL HECHO:* ${d.lugar}
*UBICACIÓN:* ${d.gps}

*FUNCIONARIO POLICIAL:*
${d.oficiales}

*CONDUCTOR:*
${d.conductor}

*VEHICULO PROTAGONISTA:*
${d.vehiculo}

*BREVE DETALLE DEL HECHO:*
${d.detalle}

*Se adjunta tomas fotográficas.*
*”INTEGRIDAD, HONESTIDAD Y TRANSPARENCIA AL SERVICIO DE LA SOCIEDAD”*`
    },

    "hurto": {
        titulo: "Hurto",
        campos: [
            { id: "hora", label: "HORA DEL HECHO", tipo: "text", width: "half" },
            { id: "fecha", label: "FECHA DEL HECHO", tipo: "text", width: "half" },
            { id: "lugar", label: "LUGAR DEL HECHO", tipo: "text", width: "full" },
            { id: "lat", label: "LATITUD", tipo: "text", width: "half" },
            { id: "long", label: "LONGITUD", tipo: "text", width: "half" },
            { id: "bloque_oficiales", width: "full" },
            { id: "bloque_denunciantes", width: "full" },
            { id: "bloque_denunciados", width: "full" },
            { id: "detalle", label: "BREVE DETALLE DEL HECHO", tipo: "textarea", width: "full" }
        ],
        formato: (d) => `*COMANDO DEPARTAMENTAL DE POLICIA LA PAZ*
-ESTACION POLICIAL INTEGRAL LA MERCED
*GRI LA MERCED*

*NATURALEZA DEL HECHO:* Hurto

*HORA DEL HECHO:* ${d.hora} aprox.
*FECHA DEL HECHO:* ${d.fecha}
*LUGAR DEL HECHO:* ${d.lugar}
*UBICACIÓN:*
*LATITUD:* ${d.lat}
*LONGITUD:* ${d.long}

*FUNCIONARIO POLICIAL:*
${d.oficiales}

*DENUNCIANTE:*
${d.denunciantes}

*DENUNCIADO:*
${d.denunciados}

*BREVE DETALLE DEL HECHO:*
${d.detalle}

*Se adjunta fotografías*

*DISCIPLINA, VALOR Y VOCACIÓN DE SERVICIO*
*🇧🇴 2025 BICENTENARIO DE BOLIVIA*`
    },
    "robo_agravado": {
        titulo: "Robo Agravado (Caseta Delta)",
        campos: [
            { id: "hora", label: "HORA DEL HECHO", tipo: "text", width: "half" },
            { id: "fecha", label: "FECHA DEL HECHO", tipo: "text", width: "half" },
            { id: "lugar", label: "LUGAR DEL HECHO", tipo: "text", width: "full" },
            { id: "lat", label: "LATITUD", tipo: "text", width: "half" },
            { id: "long", label: "LONGITUD", tipo: "text", width: "half" },
            { id: "bloque_oficiales", width: "full" },
            { id: "bloque_victimas", width: "full" },
            { id: "bloque_aprendidos", width: "full" },
            { id: "detalle", label: "BREVE DETALLE DEL HECHO", tipo: "textarea", width: "full" }
        ],
        formato: (d) => `*COMANDO DEPARTAMENTAL DE POLICIA LA PAZ*

*ESTACION POLICIAL INTEGRAL LA MERCED*
*CASETA POLICIAL EX-SURTIDOR "DELTA"*

*NATURALEZA DEL HECHO:* Robo Agravado

*HORA DEL HECHO:* ${d.hora} aprox.
*FECHA DEL HECHO:* ${d.fecha}
*LUGAR DEL HECHO:* ${d.lugar}
*UBICACIÓN:*
*LATITUD:* ${d.lat}
*LONGITUD:* ${d.long}

*FUNCIONARIO POLICIAL:*
${d.oficiales}

*VÍCTIMA:*
${d.victimas}

*APRENDIDOS:*
${d.denunciados} 

*BREVE DETALLE DEL HECHO:*
${d.detalle}

*Se adjunta tomas fotográficas.*

*”INTEGRIDAD, HONESTIDAD Y TRANSPARENCIA AL SERVICIO DE LA SOCIEDAD”*

*🇧🇴 2026 BICENTENARIO DE BOLIVIA*`
    },
    "violencia_familiar": {
        titulo: "Violencia Familiar ",
        campos: [
            { id: "hora", label: "HORA DEL HECHO", tipo: "text", width: "half" },
            { id: "fecha", label: "FECHA DEL HECHO", tipo: "text", width: "half" },
            { id: "lugar", label: "LUGAR DEL HECHO", tipo: "text", width: "full" },
            { id: "lat", label: "LATITUD", tipo: "text", width: "half" },
            { id: "long", label: "LONGITUD", tipo: "text", width: "half" },
            { id: "bloque_oficiales", width: "full" },
            { id: "bloque_denunciantes", width: "full" },
            { id: "detalle", label: "BREVE DETALLE DEL HECHO", tipo: "textarea", width: "full" }
        ],
        formato: (d) => `*COMANDO DEPARTAMENTAL DE POLICIA LA PAZ*

*ESTACIÓN POLICIAL INTEGRAL LA MERCED*

*NATURALEZA DEL HECHO:* Verificar posible delito de violencia familiar doméstica

*HORA DEL HECHO:* ${d.hora} aprox.
*FECHA DEL HECHO:* ${d.fecha}
*LUGAR DEL HECHO:* ${d.lugar}
*UBICACIÓN:*
*LATITUD:* ${d.lat}
*LONGITUD:* ${d.long}

*FUNCIONARIO POLICIAL:*
${d.oficiales}

*DENUNCIANTE:*
${d.denunciantes}

*BREVE DETALLE DEL HECHO:*
${d.detalle}

*Se adjuntan placas fotográficas*

*”INTEGRIDAD, HONESTIDAD Y TRANSPARENCIA AL SERVICIO DE LA SOCIEDAD”*`
    },
    "persona_herida": {
        titulo: "Persona Herida (KL-20 Patrullaje)",
        campos: [
            { id: "hora", label: "HORA DEL HECHO", tipo: "text", width: "half" },
            { id: "fecha", label: "FECHA DEL HECHO", tipo: "text", width: "half" },
            { id: "lugar", label: "LUGAR DEL HECHO", tipo: "text", width: "full" },
            { id: "lat", label: "LATITUD", tipo: "text", width: "half" },
            { id: "long", label: "LONGITUD", tipo: "text", width: "half" },
            { id: "bloque_oficiales", width: "full" },
            { id: "bloque_heridos", width: "full" },
            { id: "detalle", label: "BREVE DETALLE DEL HECHO", tipo: "textarea", width: "full" }
        ],
        formato: (d) => `*COMANDO DEPARTAMENTAL DE POLICÍA LA PAZ*
*ESTACIÓN POLICIAL INTEGRAL LA MERCED*
*SERVICIO RP APOYO KL-20 – PATRULLAJE MOTORIZADO*

Para conocimiento y conformidad de R-30, R-31, R-610, KL-20 y J.S. EPI La Merced.

*NATURALEZA DEL HECHO:* Persona herida (contuso cortante)

*HORA DEL HECHO:* ${d.hora} aprox.
*FECHA DEL HECHO:* ${d.fecha}
*LUGAR DEL HECHO:* ${d.lugar}
*UBICACIÓN:*
*LATITUD:* ${d.lat}
*LONGITUD:* ${d.long}

*FUNCIONARIOS POLICIALES:*
${d.oficiales}

*PERSONA HERIDA:*
${d.heridos}

*BREVE DETALLE DEL HECHO:*
${d.detalle}

*Se adjuntan placas fotográficas del hecho.*

*”INTEGRIDAD, HONESTIDAD Y TRANSPARENCIA AL SERVICIO DE LA SOCIEDAD”*`
    },
    "atropello_peaton": {
        titulo: "Atropello a Peatón (KL-20 Motorizado)",
        campos: [
            { id: "hora", label: "HORA DEL HECHO", tipo: "text", width: "half" },
            { id: "fecha", label: "FECHA DEL HECHO", tipo: "text", width: "half" },
            { id: "lugar", label: "LUGAR DEL HECHO", tipo: "text", width: "full" },
            { id: "lat", label: "LATITUD", tipo: "text", width: "half" },
            { id: "long", label: "LONGITUD", tipo: "text", width: "half" },
            { id: "bloque_oficiales", width: "full" },
            { id: "bloque_heridos", width: "full" },
            { id: "bloque_aprendidos", width: "full" },
            { id: "detalle", label: "BREVE DETALLE DEL HECHO", tipo: "textarea", width: "full" }
        ],
        formato: (d) => `*COMANDO DEPARTAMENTAL DE POLICIA LA PAZ*
*ESTACIÓN POLICIAL INTEGRAL LA MERCED*
*SERVICIO RP APOYO KL-20 PATRULLAJE MOTORIZADO*

Para conformidad de R-30, R-31, R-610, kl-20 y JS. EPI LA MERCED.

*NATURALEZA DEL HECHO:* Presunto atropello a peatón

*HORA DEL HECHO:* ${d.hora} aprox.
*FECHA DEL HECHO:* ${d.fecha}
*LUGAR DEL HECHO:* ${d.lugar}
*UBICACIÓN:*
*LATITUD:* ${d.lat}
*LONGITUD:* ${d.long}

*FUNCIONARIO POLICIAL:*
${d.oficiales}

*PERSONAS HERIDAS:*
${d.heridos}

*PERSONAS APREHENDIDAS:*
${d.personas_extra}

*BREVE DETALLE DEL HECHO:*
${d.detalle}

*Se adjunta placas fotográficas del hecho.*

*”INTEGRIDAD, HONESTIDAD Y TRANSPARENCIA AL SERVICIO DE LA SOCIEDAD”*`
    }
};