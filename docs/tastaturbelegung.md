# MST – Tastenübersicht

Automatisch aus den aktuellen Lua-Dateien erzeugt.

## mst_bin
- `0x760A9C6F` — `Config.KeysSearch = 0x760A9C6F -- Taste G: Startet das Durchsuchen einer Mülltonne.` (config\config.lua:3)

## mst_crafting
- `0x760A9C6F` — `Config.Keys = 0x760A9C6F -- Taste, mit der eine Craftingstation geöffnet oder benutzt wird.` (config\config.lua:5)
- `0x760A9C6F` — `PromptSetControlAction(craftPrompt, tonumber(Config.Keys) or 0x760A9C6F)` (client\client.lua:362)

## mst_drugdealer
- `0x760A9C6F` — `Config.Keys = 0x760A9C6F -- Taste G, mit der ein Drogenhändler angesprochen wird.` (config\config.lua:7)
- `0x760A9C6F` — `return tonumber(Config and (Config.Keys or Config.Key)) or 0x760A9C6F` (client\client.lua:256)

## mst_ffa
- `0x760A9C6F` — `Config.Keys = 0x760A9C6F -- Taste G öffnet das FFA Menü am Eingang.` (config\config.lua:5)

## mst_madamnazar
- `0x760A9C6F` — `BUY_KEY = ((Config and Config.KeysBuy) or BUY_KEY or 0x760A9C6F)` (client\client.lua:151)
- `0x760A9C6F` — `Config.KeysBuy = 0x760A9C6F -- Taste G öffnet den Kauf Dialog bei Madam Nazar.` (config\config.lua:8)
- `0x760A9C6F` — `Config.KeysInformantSingle = 0x760A9C6F -- Taste G kauft eine einmalige Standortinformation.` (config\config.lua:10)
- `0x760A9C6F` — `local BUY_KEY = ((Config and Config.KeysBuy) or 0x760A9C6F)` (client\client.lua:66)
- `0xB2F377E8` — `Config.KeysInformantPermanent = 0xB2F377E8 -- Taste F: Kauft dauerhafte Standortinformationen.` (config\config.lua:11)
- `0xB2F377E8` — `Config.KeysSell = 0xB2F377E8 -- Taste F öffnet den Verkaufs Dialog bei Madam Nazar.` (config\config.lua:9)
- `0xB2F377E8` — `local SELL_KEY = ((Config and Config.KeysSell) or 0xB2F377E8)` (client\client.lua:67)
- `0xB2F377E8` — `SELL_KEY = ((Config and Config.KeysSell) or SELL_KEY or 0xB2F377E8)` (client\client.lua:152)

## mst_pinboard
- `0x760A9C6F` — `Config.Keys = 0x760A9C6F -- Taste G: Öffnet das Schwarze Brett.` (config\config.lua:5)
- `0x760A9C6F` — `local key = (Config and Config.Keys) or 0x760A9C6F` (client\client.lua:151)
- `0x760A9C6F` — `PromptSetControlAction(prompt, (Config and Config.Keys) or 0x760A9C6F)` (client\boards.lua:44)

## mst_secretdoors
- `0x760A9C6F` — `Config.Keys = 0x760A9C6F -- Taste G, mit der Geheimtüren und Keller benutzt werden.` (config\config.lua:3)
- `0x760A9C6F` — `return tonumber(Config and (Config.Keys or Config.PromptKey)) or 0x760A9C6F` (client\client.lua:71)

## mst_shop
- `0x760A9C6F` — `Config.KeysBuy = 0x760A9C6F -- Taste G: Öffnet den Shop.` (config\config.lua:4)
- `0x760A9C6F` — `PromptSetControlAction(prompt, Config.KeysBuy or 0x760A9C6F)` (client\client.lua:288)
- `0xB2F377E8` — `Config.KeysSell = 0xB2F377E8 -- Taste F: Öffnet den Verkauf.` (config\config.lua:5)
- `0xB2F377E8` — `PromptSetControlAction(sellPrompt, Config.KeysSell or 0xB2F377E8)` (client\client.lua:300)

## mst_telegram
- `0x760A9C6F` — `Config.Keys = 0x760A9C6F -- Taste G | Öffnet die Telegrammstation.` (config\config.lua:4)

## mst_water
- `0x27D1C284` — `Config.Key_fillCanteen = 0x27D1C284  -- R Die Feldflasche auffüllen.` (config\config.lua:12)
- `0x760A9C6F` — `Config.Key_drink = 0x760A9C6F -- G Direkt an einer Wasserquelle trinken.` (config\config.lua:7)
- `0x80F28E95` — `Config.Key_fillMudBucket = 0x80F28E95 -- L Zusätzliche Taste zum Füllen eines leeren Eimers mit Flussschlamm.` (config\config.lua:10)
- `0xB2F377E8` — `Config.Key_wash = 0xB2F377E8 -- F An einer Wasserquelle waschen.` (config\config.lua:8)
- `0xCEFD9220` — `Config.Key_fillBucket = 0xCEFD9220 -- E Einen leeren Eimer auffüllen.` (config\config.lua:9)
- `0xD3ECF82F` — `Config.Key_fillBottle = 0xD3ECF82F -- B Eine leere Flasche auffüllen.` (config\config.lua:11)

