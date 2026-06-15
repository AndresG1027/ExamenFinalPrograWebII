document.addEventListener('DOMContentLoaded', () => {
    
    const cveData = [
        { id: "CVE-2023-38408", tech: "OpenSSH", severity: "Crítica", desc: "Vulnerabilidad de ejecución remota de código en ssh-agent al cargar módulos PKCS#11.", vector: "Red local o acceso a socket Unix" },
        { id: "CVE-2021-44228", tech: "Log4j", severity: "Crítica", desc: "Ejecución remota de código no autenticada mediante inyección JNDI.", vector: "Red externa, sin autenticación" },
        { id: "CVE-2024-3094", tech: "XZ Utils", severity: "Alta", desc: "Puerta trasera maliciosa inyectada en la biblioteca de compresión liblzma.", vector: "Conexiones SSH externas" },
        { id: "CVE-2023-23397", tech: "Microsoft Outlook", severity: "Alta", desc: "Elevación de privilegios que permite el robo de hashes NTLM.", vector: "Correo electrónico malicioso" },
        { id: "CVE-2022-22965", tech: "Spring Framework", severity: "Media", desc: "Ejecución remota de código (Spring4Shell) mediante enlace de datos modificado.", vector: "Peticiones HTTP manipuladas" }
    ];

    const cveTableBody = document.getElementById('cveTableBody');
    const searchInput = document.getElementById('searchInput');

    if (cveTableBody) {
        let bsModal = null;
        const modalElement = document.getElementById('cveModal');
        if (modalElement) {
            bsModal = new bootstrap.Modal(modalElement);
        }

        const renderTable = (data) => {
            cveTableBody.innerHTML = '';
            data.forEach(item => {
                const tr = document.createElement('tr');
                
                let badgeClass = 'bg-secondary';
                if (item.severity === 'Crítica') badgeClass = 'bg-danger';
                if (item.severity === 'Alta') badgeClass = 'bg-warning text-dark';
                
                tr.innerHTML = `
                    <td class="fw-bold">${item.id}</td>
                    <td>${item.tech}</td>
                    <td><span class="badge ${badgeClass}">${item.severity}</span></td>
                    <td><button class="btn btn-sm btn-outline-dark view-details" data-id="${item.id}">Ver Detalles</button></td>
                `;
                cveTableBody.appendChild(tr);
            });

            document.querySelectorAll('.view-details').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const cveId = e.target.getAttribute('data-id');
                    const cveInfo = cveData.find(c => c.id === cveId);
                    if (cveInfo && bsModal) {
                        document.getElementById('cveModalLabel').textContent = cveInfo.id;
                        document.getElementById('cveModalDesc').textContent = cveInfo.desc;
                        document.getElementById('cveModalVector').textContent = cveInfo.vector;
                        bsModal.show();
                    }
                });
            });
        };

        renderTable(cveData);

        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                const term = e.target.value.toLowerCase();
                const filtered = cveData.filter(item => 
                    item.id.toLowerCase().includes(term) || 
                    item.tech.toLowerCase().includes(term) ||
                    item.severity.toLowerCase().includes(term)
                );
                renderTable(filtered);
            });
        }
    }

    const contactForm = document.getElementById('contactForm');
    const formAlert = document.getElementById('formAlert');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const nombre = document.getElementById('nombre');
            const email = document.getElementById('email');
            const mensaje = document.getElementById('mensaje');
            
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            let isValid = true;

            contactForm.classList.remove('was-validated');

            if (nombre.value.trim().length < 3) {
                nombre.classList.add('is-invalid');
                isValid = false;
            } else {
                nombre.classList.remove('is-invalid');
                nombre.classList.add('is-valid');
            }

            if (!emailRegex.test(email.value.trim())) {
                email.classList.add('is-invalid');
                isValid = false;
            } else {
                email.classList.remove('is-invalid');
                email.classList.add('is-valid');
            }

            if (mensaje.value.trim().length < 10) {
                mensaje.classList.add('is-invalid');
                isValid = false;
            } else {
                mensaje.classList.remove('is-invalid');
                mensaje.classList.add('is-valid');
            }

            formAlert.classList.remove('d-none', 'alert-success', 'alert-danger');

            if (isValid) {
                formAlert.classList.add('alert-success');
                formAlert.textContent = 'Formulario validado correctamente. Solicitud enviada.';
                contactForm.reset();
                document.querySelectorAll('.is-valid').forEach(el => el.classList.remove('is-valid'));
            } else {
                formAlert.classList.add('alert-danger');
                formAlert.textContent = 'Por favor, corrige los errores en el formulario antes de enviar.';
            }
        });

        const inputs = contactForm.querySelectorAll('.form-control');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                if (input.classList.contains('is-invalid')) {
                    input.classList.remove('is-invalid');
                }
            });
        });
    }
});