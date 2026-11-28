# Счёт на всех

**[Попробовать демо](https://mainstarkov.github.io/node-team-split/)**

Делит общий счёт между участниками и показывает, как распределить оставшиеся копейки.

[Открыть демо](https://mainstarkov.github.io/node-team-split/)

## Возможности

- Считает доли в целых копейках.
- Указывает число участников с каждой суммой, если деление с остатком.
- Отображает итог в рублях.

## Скачать и запустить

**Требования.** Node.js 22+. Устанавливать пакеты не нужно.

Скачайте [ZIP исходников](https://github.com/mainstarkov/node-team-split/archive/refs/heads/main.zip) и откройте папку `node-team-split-main` **или** клонируйте репозиторий:

```sh
git clone https://github.com/mainstarkov/node-team-split.git
cd node-team-split
```

Выполните в этой папке:

```sh
node main.mjs
```

Откройте http://127.0.0.1:3000. Сервер слушает только ваш компьютер. Для порта 3001 в macOS или Linux выполните `PORT=3001 node main.mjs`. В Windows PowerShell сначала задайте `$env:PORT = '3001'`, затем выполните `node main.mjs`.

## Проверить работу

Для 1000 ₽ и трёх участников один платит 333,34 ₽, двое — по 333,33 ₽.

## Как устроено

`app.js` выполняет деление. `index.html` и `style.css` описывают форму, `main.mjs` публикует её локально.
