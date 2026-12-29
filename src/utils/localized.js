// Picks a product text in the current language: description_ka, description_en,
// or the plain field, which is Russian
const localized = (item, field, lang) => item[`${field}_${lang}`] || item[field];

export default localized;
