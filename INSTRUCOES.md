# Como integrar as imagens ao projeto

## 1. Copie as imagens para a pasta de assets

Crie a pasta `src/assets/` no seu projeto e coloque as 3 imagens lá:

```
src/
  assets/
    ceia-2-1280x720-1.webp          ← fundo do Hero
    Gemini_Generated_Image_ix2l0lix2l0lix2l.png   ← foto Pe. João Boda
    depositphotos_53080117-stock-photo-symbol-christianity-religion.jpg  ← fundo do Impacto
```

## 2. Copie os arquivos de output

Substitua no seu projeto:

| Arquivo de output        | Destino no projeto                   |
|--------------------------|--------------------------------------|
| App.jsx                  | src/App.jsx                          |
| Hero.jsx + Hero.css      | src/components/                      |
| Sobre.jsx + Sobre.css    | src/components/                      |
| Fundador.jsx + Fundador.css | src/components/ (NOVO)            |
| Objetivos.jsx + Objetivos.css | src/components/               |
| Impacto.jsx + Impacto.css | src/components/                     |
| Contato.jsx + Contato.css | src/components/                     |
| Navbar.jsx               | src/components/                      |

## 3. O Vite importa imagens automaticamente

Os imports nos JSX usam caminhos relativos como:
```js
import ceiaImg from '../assets/ceia-2-1280x720-1.webp';
```
O Vite resolve isso automaticamente — sem configuração extra.
