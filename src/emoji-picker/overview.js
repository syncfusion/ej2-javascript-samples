/* jshint esversion: 11 */
this.default = function () {
    let picker = new ej.emojipicker.EmojiPicker({
        select: (args) => {
            let item = args.item;
            let emojiElement = document.getElementById('overview-emoji');
            let nameElement = document.getElementById('overview-name');
            let codeElement = document.getElementById('overview-code');
            let categoryElement = document.getElementById('overview-category');
            emojiElement.textContent = item.value;
            emojiElement.classList.add('has-value');
            nameElement.textContent = item.name;
            codeElement.textContent = toCodePoints(item.value);
            categoryElement.textContent = item.groupBy ? item.groupBy : 'Category';
        }
    });
    picker.appendTo('#overview-picker');
    // The component overwrites the host aria-label at render; reapply a meaningful label.
    picker.element.setAttribute('aria-label', 'Choose an emoji');
};
/**
 * Formats the Unicode code points of a value, handling surrogate pairs and variation selectors.
 *
 * @param {string} value - Selected emoji.
 * @returns {string} - Code points such as "U+1F600" or "U+2764 U+FE0F".
 */
function toCodePoints(value) {
    let points = [];
    for (let i = 0; i < value.length; i++) {
        let code = value.charCodeAt(i);
        if (code >= 0xD800 && code <= 0xDBFF && i + 1 < value.length) {
            let next = value.charCodeAt(i + 1);
            if (next >= 0xDC00 && next <= 0xDFFF) {
                code = (code - 0xD800) * 0x400 + next - 0xDC00 + 0x10000;
                i++;
            }
        }
        let hex = code.toString(16).toUpperCase();
        while (hex.length < 4) {
            hex = '0' + hex;
        }
        points.push('U+' + hex);
    }
    return points.join(' ');
}
