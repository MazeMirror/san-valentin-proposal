# Cómo Descargar GIFs Localmente (Opcional)

Si prefieres tener los GIFs guardados localmente en lugar de usar URLs externas, puedes descargarlos siguiendo estos pasos:

## GIF Inicial (Propuesta Romántica)
URL: https://media1.tenor.com/m/rBl76ni8k64AAAAd/love-bear.gif
Nombre sugerido: `initial-love-bear.gif`

## GIFs Tristes (5 opciones)
1. https://media1.tenor.com/m/YJ3SeNM1JhMAAAAC/cat-cats.gif → `sad-cat-1.gif`
2. https://media1.tenor.com/m/PUqmm5Sj1xYAAAAC/sad-cat.gif → `sad-cat-2.gif`
3. https://media1.tenor.com/m/cq82DU6Ki_MAAAAC/crying-sad.gif → `sad-cat-3.gif`
4. https://media1.tenor.com/m/h8nruQ6psPYAAAAd/please-sad.gif → `sad-cat-4.gif`
5. https://media1.tenor.com/m/UddJlZ_67-AAAAAC/sad-cry.gif → `sad-cat-5.gif`

## GIF de Celebración
URL: https://media1.tenor.com/m/T_KSTMeYAAAAC/love-you.gif
Nombre sugerido: `happy-celebration.gif`

## Instrucciones

1. Haz clic derecho en cada URL y selecciona "Guardar como..."
2. Guárdalos en la carpeta `images/` con los nombres sugeridos
3. Actualiza `script.js` líneas 2-13 para usar rutas locales:
   ```javascript
   const images = {
       initial: "images/initial-love-bear.gif",
       sad: [
           "images/sad-cat-1.gif",
           "images/sad-cat-2.gif",
           "images/sad-cat-3.gif",
           "images/sad-cat-4.gif",
           "images/sad-cat-5.gif"
       ],
       happy: "images/happy-celebration.gif"
   };
   ```
