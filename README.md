# 像母語者一樣學英語

照母語者學會英語的順序練習：先聽、再做、再說，自己發現規律，最後才認字。教材全部用圖片和聲音，沒有中文翻譯；按鈕和提示是中文。

**網址：** https://wesley3023.github.io/English-Like-a-Native/

用 Edge 或 Chrome 打開，開啟聲音，在廚房按「開始聽」。不用登入，手機也能用。

## 七個步驟

廚房、客廳、公園、商店四個地方，每個地方都走同樣七步。年齡只是大致對應。

| 步驟 | 大約年齡 | 做什麼 |
|---|---|---|
| 聽 | 1 歲前 | 聽人邊指邊介紹，也可以隨時點東西來聽 |
| 做 | 1–2 歲 | 聽指令找東西、開冰箱、把東西放好 |
| 說 | 2–3 歲 | 先跟著說整句，再看畫面自己說 |
| 規律 | 3–4 歲 | 聽完例子，選出聽起來對的那句；自創的字用來確認規則真的學會了 |
| 聊天 | 4–5 歲 | 和人物來回對話，答得奇怪時對方會愣一下，不會打叉 |
| 故事 | 5–6 歲 | 先只聽，再看字、排順序，最後自己說 |
| 認字 | 6 歲起 | 從聽過的詞開始認字，最後自己讀句子 |

總共 40 個詞、32 句口說、8 個規律、4 段對話、4 個故事。聽懂的詞會在「再遇見」回來複習，間隔是 1、3、7、16、35、90 天。

## 進度存在哪裡

進度只存在這個瀏覽器（localStorage，名稱 `english-like-a-native:records`），不會上傳，也不會同步到其他裝置。清除瀏覽資料後，進度就沒有了。

## 聲音和麥克風

- 英語由瀏覽器朗讀，自然程度看裝置和瀏覽器。可以在「設定」換聲音和語速。
- 語音辨識由瀏覽器處理，聲音會傳給瀏覽器廠商。不能用或不想用麥克風時，按「我說了」就好。
- iPhone 開著靜音模式時聽不到朗讀，請關掉靜音、調大音量。
- 放不出聲音時，會改用文字顯示。

## 檔案

- `index.html`：整個工具。程式、圖和字型都在這一個檔案裡，下載後直接打開也能用
- `source/`：原始碼。教材在 `source/src/content/`，圖在 `source/src/art/`
- `THIRD-PARTY-NOTICES.txt`：使用的公開套件和字型的授權

## 修改內容

需要 Node.js 22.12 以上。

```
cd source
npm install
npm run dev      # 邊改邊看
npm run build    # 檢查後更新最外層的 index.html
```

## 設計依據

- 步驟順序參考美國 CDC 的兒童發展里程碑：[18 個月](https://www.cdc.gov/act-early/milestones/18-months.html)、[30 個月](https://www.cdc.gov/act-early/milestones/30-months.html)、[3 歲](https://www.cdc.gov/act-early/milestones/3-years.html)、[5 歲](https://www.cdc.gov/act-early/milestones/5-years.html)
- 先大量聽：[8 個月大的嬰兒聽 2 分鐘，就能從連續語音裡認出詞](https://pubmed.ncbi.nlm.nih.gov/8943209/)
- 用自創的字確認規則：[1958 年的 wug 實驗](https://www.tandfonline.com/doi/pdf/10.1080/00437956.1958.11659661)
- 來回對話：[對話來回次數和大腦語言區的反應有關，不只是聽到的字數](https://pubmed.ncbi.nlm.nih.gov/29442613/)
- 認字從聲音開始：[NICHD 的閱讀教學說明](https://www1.nichd.nih.gov/health/topics/reading/conditioninfo/teach)
- 成人和小孩不同：[學文法的能力約 17.4 歲後穩定下降](https://pubmed.ncbi.nlm.nih.gov/29729947/)，所以加了間隔複習，以及想看才打開的中文規則說明
