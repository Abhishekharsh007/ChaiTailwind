const StyleEngine = {
  attributeClassName: [
    {
      query: /^chai-m-(\d+)-?(\d+)?$/,
      prop: (m) => `margin: ${m[1]}px ${m[2] || m[1]}px;`,
    },
    {
      query: /^chai-p-(\d+)-?(\d+)?$/,
      prop: (m) => `padding: ${m[1]}px ${m[2] || m[1]}px;`,
    },
    { query: /^chai-bg-([a-z]+)$/, prop: (m) => `background-color: ${m[1]};` },
    {
      query: /^chai-text-(center|left|right|justify)$/,
      prop: (m) => `text-align: ${m[1]};`,
    },
    {
      query: /^chai-text-([a-z]+)$/,
      prop: (m) => `color: ${m[1]};`,
    },
    { query: /^chai-text-(\d+)$/, prop: (m) => `font-size: ${m[1]}px;` },
    {
      query: /^chai-b-(\d+)-([a-z]+)-([a-z]+)$/,
      prop: (m) => `border: ${m[1]}px ${m[2]} ${m[3]};`,
    },
    { query: /^chai-rounded-(\d+)$/, prop: (m) => `border-radius: ${m[1]}px;` },
    { query: /^chai-w-(\d+)$/, prop: (m) => `width: ${m[1]}px;` },
    { query: /^chai-h-(\d+)$/, prop: (m) => `height: ${m[1]}px;` },
    { query: /^chai-font-(bold|light)$/, prop: (m) => `font-weight: ${m[1]};` },
  ],

  colors: `
    root {
      white: #ffffff;
      black: #000000;
      silver: #C0C0C0;
      gray: #808080;
      red: #FF0000;
      maroon: #800000;
      yellow: #FFFF00;
      olive: #808000;
      lime: #00FF00;
      green: #008000;
      aqua: #00FFFF;
      teal: #008080;
      blue: #0000FF;
      navy: #000080;
      fuchsia: #FF00FF;
      purple: #800080 ;
    }
    `,

  init() {
    const styleTag = document.createElement("style");
    let generatedCss = this.colors;
    const seenClasses = new Set();

    // Scan all elements for classes
    document.querySelectorAll("*").forEach((el) => {
      el.classList.forEach((className) => {
        if (seenClasses.has(className)) return;

        // Match class against our attributeClassName
        for (const rule of this.attributeClassName) {
          const match = className.match(rule.query);
          if (match) {
            const cssBody = rule.prop(match);
            generatedCss += `.${className} { ${cssBody} }\n`;
            seenClasses.add(className);
            break;
          }
        }
      });
    });

    styleTag.innerHTML = generatedCss;
    document.head.appendChild(styleTag);
  },
};

// Run the engine
StyleEngine.init();
