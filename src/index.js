import { createClient } from 'https://cdn.skypack.dev/@supabase/supabase-js@2';

const supabaseUrl = 'https://lpbxwjlfkavxzvxzoecz.supabase.co';
const supabaseKey = 'sb_publishable_KvwLrPx8pdfdnf7aq0kqYQ_b6KOwh3U'; // Asegúrate de poner tu clave real aquí
const supabase = createClient(supabaseUrl, supabaseKey);

// --- Función para Guardar Cliente ---
document.getElementById('btnGuardar').addEventListener('click', async () => {
  const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;
      const telefono = document.getElementById('telefono').value;

        const { error } = await supabase.from('Clientes').insert([{ nombre, email, telefono }]);
          
            if (error) alert('Error: ' + error.message);
              else alert('Guardado con éxito!');
              });

              // --- Función para Registrar Usuario ---
              document.getElementById('btnRegistro').addEventListener('click', async () => {
                const email = document.getElementById('emailAuth').value;
                  const password = document.getElementById('passAuth').value;

                    const { error } = await supabase.auth.signUp({ email, password });
                      if (error) alert('Error al registrar: ' + error.message);
                        else alert('¡Usuario registrado!');
                        });

                        // --- Función para Login ---
                        document.getElementById('btnLogin').addEventListener('click', async () => {
                          const email = document.getElementById('emailAuth').value;
                            const password = document.getElementById('passAuth').value;

                              const { error } = await supabase.auth.signInWithPassword({ email, password });
                                if (error) alert('Error al iniciar sesión: ' + error.message);
                                  else alert('¡Bienvenido!');
                                  });