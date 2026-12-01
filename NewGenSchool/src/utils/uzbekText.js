export function repairMojibake(value) {
  return value
    .replace(/\u0432\u0402\u0098/g, '\u2018')
    .replace(/\u0432\u0402\u2122/g, '\u2019')
    .replace(/\u0432\u0402\u045a/g, '\u201a')
    .replace(/\u0432\u0402\u045b/g, '\u201c')
    .replace(/\u0432\u0402\u045c/g, '\u201d')
    .replace(/\u0432\u0402\u201c/g, '\u2013')
    .replace(/\u0432\u0402\u201d/g, '\u2014')
    .replace(/\u0432\u0402\u045e/g, '\u2026')
    .replace(/\u0412\u00b7/g, '\u00b7')
    .replace(/\u0412\u00a9/g, '\u00a9')
    .replace(/\u0412\u00b0/g, '\u00b0');
}

export function convertVisibleText(value) {
  return repairMojibake(value)
    .replace(/(^|[^\p{L}])(sh|ch)(?=$|[^\p{L}])/giu, (match, prefix, pair) => {
      const converted = pair.toLowerCase() === 'sh' ? 'ş' : 'ç';
      return prefix + (pair[0] === pair[0].toUpperCase() ? converted.toUpperCase() : converted);
    })
    .replace(/(^|[^\p{L}])([gGoO])(?:['’‘ʻʼ\u02BB])(?=$|[^\p{L}])/gu, (match, prefix, letter) => {
      const converted = letter.toLowerCase() === 'g' ? 'ğ' : 'ö';
      return prefix + (letter === letter.toUpperCase() ? converted.toUpperCase() : converted);
    });
}
