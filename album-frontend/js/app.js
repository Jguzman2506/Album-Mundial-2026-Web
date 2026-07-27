document.addEventListener('DOMContentLoaded', () => {
    
    // ===============================
    // 1. CONFIGURACIÓN DE LA API
    // ===============================
    const API_BASE_URL = 'https://sticker-album-server-proyect-production.up.railway.app/api';
    const SOCKET_URL = 'https://sticker-album-server-proyect-production.up.railway.app';
    const API_KEY = 'WC2026_GRP7_0DD97EFC96526C19'; 

    const opcionesFetch = (metodo = 'GET', cuerpo = null) => {
        const opciones = {
            method: metodo,
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': API_KEY,
                'Authorization': `Bearer ${API_KEY}`
            }
        };
        if (cuerpo) opciones.body = JSON.stringify(cuerpo);
        return opciones;
    };

    // Helper para evitar saturación del servidor (Delay)
    const delay = ms => new Promise(res => setTimeout(res, ms));

    // =======================
    // 2. CONEXIÓN SOCKET.IO
    // =======================
    const socket = io(SOCKET_URL, {
        auth: { apiKey: API_KEY } 
    });

    socket.on('connect', () => console.log('Conectado al Socket del Profe'));
    socket.on('market:new_offer', (data) => {
        if (vistaMercado.style.display !== 'none') cargarOfertasGlobales();
    });

    // ==================================
    // 3. ESTRUCTURA VISUAL DEL ÁLBUM
    // ==================================
    const equiposMundial = {
        'MEX': { nombre: 'México', flag: 'mx', grupo: 'A' }, 'RSA': { nombre: 'South Africa', flag: 'za', grupo: 'A' }, 'KOR': { nombre: 'Korea Republic', flag: 'kr', grupo: 'A' }, 'CZE': { nombre: 'Czechia', flag: 'cz', grupo: 'A' },
        'CAN': { nombre: 'Canada', flag: 'ca', grupo: 'B' }, 'BIH': { nombre: 'Bosnia-Herzegovina', flag: 'ba', grupo: 'B' }, 'QAT': { nombre: 'Qatar', flag: 'qa', grupo: 'B' }, 'SUI': { nombre: 'Switzerland', flag: 'ch', grupo: 'B' },
        'BRA': { nombre: 'Brazil', flag: 'br', grupo: 'C' }, 'MAR': { nombre: 'Morocco', flag: 'ma', grupo: 'C' }, 'HAI': { nombre: 'Haiti', flag: 'ht', grupo: 'C' }, 'SCO': { nombre: 'Scotland', flag: 'gb-sct', grupo: 'C' },
        'USA': { nombre: 'USA', flag: 'us', grupo: 'D' }, 'PAR': { nombre: 'Paraguay', flag: 'py', grupo: 'D' }, 'AUS': { nombre: 'Australia', flag: 'au', grupo: 'D' }, 'TUR': { nombre: 'Türkiye', flag: 'tr', grupo: 'D' },
        'GER': { nombre: 'Germany', flag: 'de', grupo: 'E' }, 'CUW': { nombre: 'Curaçao', flag: 'cw', grupo: 'E' }, 'CIV': { nombre: 'Côte d\'Ivoire', flag: 'ci', grupo: 'E' }, 'ECU': { nombre: 'Ecuador', flag: 'ec', grupo: 'E' },
        'NED': { nombre: 'Netherlands', flag: 'nl', grupo: 'F' }, 'JPN': { nombre: 'Japan', flag: 'jp', grupo: 'F' }, 'SWE': { nombre: 'Sweden', flag: 'se', grupo: 'F' }, 'TUN': { nombre: 'Tunisia', flag: 'tn', grupo: 'F' },
        'BEL': { nombre: 'Belgium', flag: 'be', grupo: 'G' }, 'EGY': { nombre: 'Egypt', flag: 'eg', grupo: 'G' }, 'IRN': { nombre: 'IR Iran', flag: 'ir', grupo: 'G' }, 'NZL': { nombre: 'New Zealand', flag: 'nz', grupo: 'G' },
        'ESP': { nombre: 'Spain', flag: 'es', grupo: 'H' }, 'CPV': { nombre: 'Cabo Verde', flag: 'cv', grupo: 'H' }, 'KSA': { nombre: 'Saudi Arabia', flag: 'sa', grupo: 'H' }, 'URU': { nombre: 'Uruguay', flag: 'uy', grupo: 'H' },
        'FRA': { nombre: 'France', flag: 'fr', grupo: 'I' }, 'SEN': { nombre: 'Senegal', flag: 'sn', grupo: 'I' }, 'IRQ': { nombre: 'Iraq', flag: 'iq', grupo: 'I' }, 'NOR': { nombre: 'Norway', flag: 'no', grupo: 'I' },
        'ARG': { nombre: 'Argentina', flag: 'ar', grupo: 'J' }, 'ALG': { nombre: 'Algeria', flag: 'dz', grupo: 'J' }, 'AUT': { nombre: 'Austria', flag: 'at', grupo: 'J' }, 'JOR': { nombre: 'Jordan', flag: 'jo', grupo: 'J' },
        'POR': { nombre: 'Portugal', flag: 'pt', grupo: 'K' }, 'COD': { nombre: 'Congo DR', flag: 'cd', grupo: 'K' }, 'UZB': { nombre: 'Uzbekistan', flag: 'uz', grupo: 'K' }, 'COL': { nombre: 'Colombia', flag: 'co', grupo: 'K' },
        'ENG': { nombre: 'England', flag: 'gb-eng', grupo: 'L' }, 'CRO': { nombre: 'Croatia', flag: 'hr', grupo: 'L' }, 'GHA': { nombre: 'Ghana', flag: 'gh', grupo: 'L' }, 'PAN': { nombre: 'Panama', flag: 'pa', grupo: 'L' }
    };

    // =============================
    // 4. INTERFAZ Y NAVEGACIÓN
    // =============================
    const btnAlbum = document.getElementById('btn-album');
    const btnSobres = document.getElementById('btn-sobres');
    const btnMercado = document.getElementById('btn-mercado');

    const vistaAlbum = document.getElementById('vista-album');
    const vistaSobres = document.getElementById('vista-sobres');
    const vistaMercado = document.getElementById('vista-mercado');

    function ocultarTodasLasVistas() {
        [vistaAlbum, vistaSobres, vistaMercado].forEach(v => { if(v) v.style.display = 'none'; });
        [btnAlbum, btnSobres, btnMercado].forEach(b => { if(b) b.classList.remove('activo'); });
    }

    if (btnAlbum) btnAlbum.addEventListener('click', () => { ocultarTodasLasVistas(); vistaAlbum.style.display = 'block'; btnAlbum.classList.add('activo'); cargarMiAlbum(); });
    if (btnSobres) btnSobres.addEventListener('click', () => { ocultarTodasLasVistas(); vistaSobres.style.display = 'block'; btnSobres.classList.add('activo'); });
    if (btnMercado) btnMercado.addEventListener('click', () => { ocultarTodasLasVistas(); vistaMercado.style.display = 'block'; btnMercado.classList.add('activo'); cargarMercado(); });

    // =================================================
    // 5. LÓGICA DEL ÁLBUM CON BUSCADOR
    // =================================================
    const albumGrid = document.getElementById('album-grid');
    const buscadorAlbum = document.getElementById('buscador-album');
    let misCartasPegadas = []; 
    
    async function cargarMiAlbum() {
        if (!albumGrid) return;
        albumGrid.innerHTML = '<p style="color:#fff; text-align:center;">Cargando tu álbum...</p>';
        try {
            const res = await fetch(`${API_BASE_URL}/album`, opcionesFetch());
            const data = await res.json();
            
            misCartasPegadas = [];

            if (data && Array.isArray(data.pages)) {
                data.pages.forEach(pagina => {
                    if (pagina.stickers) {
                        pagina.stickers.forEach(carta => {
                            const codigo = carta.cardCode || carta.code || carta.stickerCode || carta.id;
                            if (codigo) {
                                const codigoLimpio = String(codigo).toUpperCase().trim();
                                if (carta.status === 'STUCK' || carta.status === 'REPEATED' || carta.quantity > 0) {
                                    if (!misCartasPegadas.includes(codigoLimpio)) {
                                        misCartasPegadas.push(codigoLimpio);
                                    }
                                }
                            }
                        });
                    }
                });
            }
                
            console.log("Cartas que se van a pintar de verde:", misCartasPegadas);
            dibujarAlbum(misCartasPegadas, buscadorAlbum ? buscadorAlbum.value.toUpperCase() : "");
        } catch (error) {
            console.error("Error cargando álbum:", error);
            albumGrid.innerHTML = '<p style="color:#ef4444; text-align:center;">Error al conectar con la API.</p>';
        }
    }

    if (buscadorAlbum) {
        buscadorAlbum.addEventListener('input', (e) => {
            const textoBuscado = e.target.value.toUpperCase();
            dibujarAlbum(misCartasPegadas, textoBuscado);
        });
    }

    function dibujarAlbum(cartasPegadas, filtro = "") {
        albumGrid.innerHTML = ''; 
        const grupos = {};
        
        Object.keys(equiposMundial).forEach(codigo => {
            const info = equiposMundial[codigo];
            const nombreGrupo = `Grupo ${info.grupo}`;
            if (!grupos[nombreGrupo]) grupos[nombreGrupo] = [];
            grupos[nombreGrupo].push({ codigo, nombre: info.nombre, flag: info.flag });
        });

        Object.keys(grupos).sort().forEach(nombreGrupo => {
            const equiposFiltrados = grupos[nombreGrupo].filter(equipo => {
                if (!filtro) return true; 
                if (equipo.nombre.toUpperCase().includes(filtro) || equipo.codigo.includes(filtro)) return true;
                
                for(let i=1; i<=12; i++) {
                    if (`${equipo.codigo}-${i}`.includes(filtro)) return true;
                }
                return false;
            });

            if (equiposFiltrados.length === 0) return; 

            const seccionGrupo = document.createElement('div');
            seccionGrupo.style.marginBottom = "40px";
            seccionGrupo.style.width = "100%";
            seccionGrupo.innerHTML = `<h2 class="titulo-grupo">${nombreGrupo}</h2>`;
            albumGrid.appendChild(seccionGrupo);

            equiposFiltrados.forEach(equipo => {
                const seccionPais = document.createElement('div');
                seccionPais.style.marginBottom = "25px";
                seccionPais.innerHTML = `<h3 class="titulo-equipo"><img src="https://flagcdn.com/${equipo.flag}.svg" width="24" style="border-radius:2px;"> ${equipo.nombre} (${equipo.codigo})</h3>`;
                
                const gridCartas = document.createElement('div');
                gridCartas.style.display = 'grid';
                gridCartas.style.gridTemplateColumns = 'repeat(auto-fill, minmax(75px, 1fr))';
                gridCartas.style.gap = '8px';

                for (let i = 1; i <= 12; i++) {
                    const codigoCarta = `${equipo.codigo}-${i}`;
                    
                    if (filtro && !codigoCarta.includes(filtro) && !equipo.nombre.toUpperCase().includes(filtro) && !equipo.codigo.includes(filtro)) {
                        continue;
                    }

                    const slot = document.createElement('div');
                    slot.textContent = codigoCarta; 
                    
                    if (cartasPegadas.includes(codigoCarta)) {
                        slot.className = 'slot-carta slot-lleno';
                    } else {
                        slot.className = 'slot-carta slot-vacio';
                        slot.style.cursor = 'pointer';
                        slot.title = 'Haz clic para pegar si la tienes en inventario';
                        
                        slot.onclick = async () => {
                            try {
                                const res = await fetch(`${API_BASE_URL}/album/stick`, opcionesFetch('POST', { cardCode: codigoCarta }));
                                if (res.ok) {
                                    alert(`¡Excelente! Has pegado la barajita ${codigoCarta} en tu álbum.`);
                                    cargarMiAlbum(); 
                                    if (vistaMercado.style.display !== 'none') cargarMercado(); 
                                } else {
                                    const err = await res.json();
                                    alert(`No se pudo pegar: ${err.message || 'Verifica tu inventario.'}`);
                                }
                            } catch (e) {
                                alert("Error al intentar comunicarse con el servidor.");
                            }
                        };
                    }
                    
                    gridCartas.appendChild(slot);
                }
                seccionPais.appendChild(gridCartas);
                seccionGrupo.appendChild(seccionPais);
            });
        });
    }

    // =========================
    // 6. LÓGICA DE SOBRES
    // =========================
    const btnAbrirSobre = document.getElementById('btn-abrir-sobre');
    const resultadoSobre = document.getElementById('resultado-sobre');

    async function actualizarContadorSobres() {
        if (!btnAbrirSobre) return;
        try {
            const res = await fetch(`${API_BASE_URL}/groups/me`, opcionesFetch());
            if (res.ok) {
                const perfil = await res.json();
                const disponibles = perfil.unopenedPacks || (perfil.group && perfil.group.unopenedPacks) || 0;
                btnAbrirSobre.textContent = `Abrir Sobre (Quedan: ${disponibles})`;
            } else {
                btnAbrirSobre.textContent = `Abrir Sobre (Forzado)`;
            }
        } catch (e) { 
            btnAbrirSobre.textContent = `Abrir Sobre (Forzado)`;
        } finally {
            btnAbrirSobre.disabled = false; 
        }
    }

    if (btnAbrirSobre && resultadoSobre) {
        btnAbrirSobre.addEventListener('click', async () => {
            btnAbrirSobre.disabled = true;
            const textoPrevio = btnAbrirSobre.textContent;
            btnAbrirSobre.textContent = "Abriendo y pegando...";

            try {
                const res = await fetch(`${API_BASE_URL}/packs/open`, opcionesFetch('GET')); 
                if (!res.ok) {
                    const err = await res.json();
                    alert(`Error: ${err.message || 'No se pudo abrir el sobre'}`);
                    btnAbrirSobre.textContent = textoPrevio;
                    btnAbrirSobre.disabled = false;
                    return;
                }

                const cartasDelSobre = await res.json(); 
                const lista = Array.isArray(cartasDelSobre) ? cartasDelSobre : (cartasDelSobre.pack || cartasDelSobre.cards || []);

                resultadoSobre.innerHTML = ''; 
                resultadoSobre.className = 'contenedor-resultado-sobre';

                for (const carta of lista) {
                    const codigoCarta = carta.code || carta;
                    let esNueva = true;

                    try {
                        const resStick = await fetch(`${API_BASE_URL}/album/stick`, opcionesFetch('POST', { cardCode: codigoCarta }));
                        if (!resStick.ok) esNueva = false;
                    } catch (e) {
                        esNueva = false;
                    }

                    const cromo = document.createElement('div');
                    if (esNueva) {
                        cromo.className = 'slot-carta slot-lleno tarjeta-sobre-nueva';
                        cromo.innerHTML = `
                            <div class="codigo-carta-sobre">${codigoCarta}</div>
                            <div class="etiqueta-estado-sobre etiqueta-nueva">NUEVA</div>
                        `;
                    } else {
                        cromo.className = 'slot-carta slot-lleno tarjeta-sobre-repetida';
                        cromo.innerHTML = `
                            <div class="codigo-carta-sobre">${codigoCarta}</div>
                            <div class="etiqueta-estado-sobre etiqueta-repetida-sobre">REPETIDA</div>
                        `;
                    }
                    resultadoSobre.appendChild(cromo);
                }

            } catch (error) {
                alert("Error de red al intentar abrir el sobre.");
            } finally {
                await actualizarContadorSobres();
                await cargarMiAlbum(); 
                btnAbrirSobre.disabled = false;
            }
        });
    }

    // ========================================
    // 7. LÓGICA DEL MERCADO E INTERCAMBIOS
    // ========================================
    let ofertasCacheadas = [];

    async function cargarMercado() {
        cargarMisRepetidas();
        cargarOfertasGlobales();
    }

    async function cargarMisRepetidas() {
        const gridRep = document.getElementById('grid-repetidas');
        if (!gridRep) return;
        gridRep.innerHTML = '<p class="texto-cargando">Cargando...</p>';

        try {
            const res = await fetch(`${API_BASE_URL}/album`, opcionesFetch());
            const data = await res.json();
            
            const listaRepetidas = (data && Array.isArray(data.pages))
                ? data.pages.flatMap(pagina => pagina.stickers || [])
                            .filter(carta => carta.quantity > 1 || carta.status === 'REPEATED')
                : [];

            if (listaRepetidas.length === 0) {
                gridRep.innerHTML = '<p class="texto-vacio">No tienes repetidas.</p>';
                return;
            }
            
            gridRep.innerHTML = '';
            listaRepetidas.forEach(carta => {
                const codigoCarta = carta.cardCode || carta.code || carta;
                const cuantasOfrecer = carta.quantity ? carta.quantity - 1 : 1;
                
                for(let k = 0; k < cuantasOfrecer; k++) {
                    const d = document.createElement('div');
                    d.className = 'slot-carta slot-lleno tarjeta-repetida';
                    d.innerHTML = `
                        <div class="contenedor-info-carta">
                            <div class="codigo-carta">${codigoCarta}</div>
                            <span class="etiqueta-repetida">Repetida</span>
                        </div>
                        <button class="btn-ofrecer">Ofrecer</button>
                    `;
                    
                    d.querySelector('button').onclick = () => crearOferta(codigoCarta);
                    gridRep.appendChild(d);
                }
            });
        } catch (error) {
            console.error("Error cargando repetidas:", error);
            gridRep.innerHTML = '<p class="texto-error">Error al cargar.</p>';
        }
    }

    async function crearOferta(codigoOfrecido) {
        try {
            const resPerfil = await fetch(`${API_BASE_URL}/groups/me`, opcionesFetch());
            let miIdGrupoPropio = null;
            let miNumeroDeGrupo = null;

            if (resPerfil.ok) {
                const miPerfil = await resPerfil.json();
                const gInfo = miPerfil.group || miPerfil;
                miIdGrupoPropio = String(gInfo._id || gInfo.id || miPerfil.groupId);
                miNumeroDeGrupo = gInfo.groupNumber;
            }

            const resGrupos = await fetch(`${API_BASE_URL}/groups`, opcionesFetch());
            if (!resGrupos.ok) return alert("Error al obtener la lista de grupos.");
            const datosGrupos = await resGrupos.json();
            const listaGrupos = datosGrupos.groups || (Array.isArray(datosGrupos) ? datosGrupos : []);

            let gruposCompaneros = listaGrupos.filter(g => {
                const idActual = String(g._id || g.id);
                const esMismoId = (miIdGrupoPropio && idActual === miIdGrupoPropio);
                const esMismoNumero = (miNumeroDeGrupo && g.groupNumber === miNumeroDeGrupo);
                return !esMismoId && !esMismoNumero;
            });

            if (gruposCompaneros.length === 0 && listaGrupos.length > 0) {
                gruposCompaneros = listaGrupos;
            }

            if (gruposCompaneros.length === 0) {
                alert("No se encontraron otros grupos registrados.");
                return;
            }

            let mensaje = `Ofreciendo tu barajita ${codigoOfrecido}.\nSelecciona el número del grupo con el que deseas cambiar:\n\n`;
            gruposCompaneros.forEach((g, index) => {
                mensaje += `${index + 1}. ${g.name || `Grupo ${g.groupNumber}`}\n`;
            });

            const seleccion = prompt(mensaje);
            if (!seleccion) return; 

            const indiceSeleccionado = parseInt(seleccion) - 1;
            if (isNaN(indiceSeleccionado) || indiceSeleccionado < 0 || indiceSeleccionado >= gruposCompaneros.length) {
                alert("Selección inválida.");
                return;
            }

            const grupoDestino = gruposCompaneros[indiceSeleccionado];
            const targetGroupId = grupoDestino._id || grupoDestino.id;

            const resDup = await fetch(`${API_BASE_URL}/groups/${targetGroupId}/duplicates`, opcionesFetch());
            if (!resDup.ok) return alert("No se pudieron consultar las barajitas de este grupo.");
            const datosDup = await resDup.json();
            const repetidasDestino = datosDup.duplicates || (Array.isArray(datosDup) ? datosDup : []);

            const codigosDisponibles = repetidasDestino.map(c => {
                if (typeof c === 'object') return (c.code || c.cardCode || c.id || '').toUpperCase();
                return String(c).toUpperCase();
            }).filter(c => c !== '');

            if (codigosDisponibles.length === 0) {
                alert(`El grupo seleccionado no tiene barajitas repetidas disponibles.`);
                return;
            }

            let mensajeCartas = `Escribe el NÚMERO o el CÓDIGO exacto de la barajita que quieres pedirles:\n\n`;
            codigosDisponibles.forEach((codigo, index) => {
                mensajeCartas += `${index + 1}. ${codigo}\n`;
            });

            const seleccionCarta = prompt(mensajeCartas);
            if (!seleccionCarta) return;

            const entradaUsuario = seleccionCarta.trim().toUpperCase();
            let requestedCardCode = null;

            const idxCarta = parseInt(entradaUsuario) - 1;
            if (!isNaN(idxCarta) && idxCarta >= 0 && idxCarta < codigosDisponibles.length) {
                requestedCardCode = codigosDisponibles[idxCarta];
            } else if (codigosDisponibles.includes(entradaUsuario)) {
                requestedCardCode = entradaUsuario;
            }

            if (!requestedCardCode) {
                alert("Selección de barajita inválida.");
                return;
            }

            completarFlujoIntercambio(targetGroupId, codigoOfrecido, requestedCardCode);

        } catch (error) {
            console.error(error);
            alert("Error procesando el flujo de intercambio.");
        }
    }

    async function completarFlujoIntercambio(targetGroupId, codigoOfrecido, requestedCardCode) {
        try {
            const res = await fetch(`${API_BASE_URL}/trades`, opcionesFetch('POST', {
                targetGroupId: targetGroupId,
                offeredCardCode: codigoOfrecido,
                requestedCardCode: requestedCardCode
            }));

            if (res.ok) {
                alert(`¡Propuesta enviada con éxito!`);
                cargarMercado(); 
            } else {
                const err = await res.json();
                alert(`Error: ${err.message || err.error || 'No se pudo procesar la oferta.'}`);
            }
        } catch (error) {
            console.error(error);
            alert("Error al enviar la oferta.");
        }
    }

    async function cargarOfertasGlobales() {
        const gridOfertas = document.getElementById('grid-ofertas-globales');
        if (!gridOfertas) return;
        gridOfertas.innerHTML = '<p style="color:#fff; font-size: 0.9rem;">Cargando mercado...</p>';

        try {
            const res = await fetch(`${API_BASE_URL}/trades`, opcionesFetch());
            const ofertas = await res.json();
            const listaOfertas = Array.isArray(ofertas) ? ofertas : (ofertas.data || ofertas.trades || []);
            
            ofertasCacheadas = listaOfertas.filter(o => o.status === 'pending' || o.status === 'PENDING');
            renderizarOfertasFiltradas(ofertasCacheadas);
        } catch (error) {
            gridOfertas.innerHTML = '<p style="color:#ef4444; font-size: 0.9rem;">Error al conectar con las ofertas.</p>';
        }
    }

    function renderizarOfertasFiltradas(lista) {
        const gridOfertas = document.getElementById('grid-ofertas-globales');
        if (!gridOfertas) return;

        if (lista.length === 0) {
            gridOfertas.innerHTML = '<p class="texto-vacio-mercado">No hay ofertas disponibles.</p>';
            return;
        }

        gridOfertas.innerHTML = '';
        lista.forEach(oferta => {
            let nombreGrupo = "Grupo Desconocido";
            if (oferta.proposerGroup) {
                nombreGrupo = oferta.proposerGroup.name || `Grupo ${oferta.proposerGroup.groupNumber}`;
            }

            const div = document.createElement('div');
            div.className = 'tarjeta-oferta-global'; 

            div.innerHTML = `
                <div class="info-oferta">
                    <span class="oferta-grupo"> De: ${nombreGrupo}</span>
                    <span class="oferta-etiqueta">Dan:</span> <strong class="oferta-carta-dan">${oferta.offeredCardCode}</strong> <br>
                    <span class="oferta-etiqueta">Piden:</span> <strong class="oferta-carta-piden">${oferta.requestedCardCode}</strong>
                </div>
                <button class="btn-aceptar-oferta">Aceptar</button>
            `;

            div.querySelector('.btn-aceptar-oferta').onclick = () => aceptarOferta(oferta._id || oferta.id);
            gridOfertas.appendChild(div);
        });
    }

    const buscadorMercado = document.getElementById('buscador-market');
    if (buscadorMercado) {
        buscadorMercado.addEventListener('input', (evento) => {
            const textoBuscado = evento.target.value.toUpperCase();
            const ofertasFiltradas = ofertasCacheadas.filter(oferta => 
                oferta.offeredCardCode.includes(textoBuscado) || 
                oferta.requestedCardCode.includes(textoBuscado)
            );
            renderizarOfertasFiltradas(ofertasFiltradas);
        });
    }

    async function aceptarOferta(idOferta) {
        if (!confirm("¿Seguro que quieres aceptar este intercambio?")) return;

        try {
            const res = await fetch(`${API_BASE_URL}/trades/${idOferta}/accept`, opcionesFetch('POST'));
            if (res.ok) {
                alert("¡Intercambio realizado con éxito!");
                cargarMercado();
                cargarMiAlbum(); 
            } else {
                const err = await res.json();
                alert(`No se pudo aceptar: ${err.message || 'Verifica tus repetidas.'}`);
            }
        } catch (error) {
            alert("Error de conexión al procesar el intercambio.");
        }
    }

    // =======================
    // EXPOSICIÓN GLOBAL
    // =======================
    window.crearOferta = crearOferta;
    window.aceptarOferta = aceptarOferta;

    // ================
    // INICIALIZACIÓN
    // ================
    cargarMiAlbum();
    actualizarContadorSobres();
});