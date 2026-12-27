const inputTag = document.querySelector<HTMLInputElement>("#searchInput");
if (!inputTag) throw new Error("#searchInput not found");
const ulTag = document.querySelector("ul");
if (!ulTag) throw new Error("ul not found");
const booksContainerWrapperTag = document.querySelector<HTMLDivElement>("#booksContainerWrapper")
if (!booksContainerWrapperTag) throw new Error("#booksContainerWrapper not found");
const booksContainerTag = document.querySelector<HTMLDivElement>("#booksContainer")
if (!booksContainerTag) throw new Error("#booksContainer not found");
const bookImgTag = booksContainerWrapperTag.querySelector<HTMLImageElement>('img');
if(!bookImgTag) throw new Error("img not found");
const inputContainerTag = document.querySelector<HTMLDivElement>("#inputContainer");
if(!inputContainerTag) throw new Error("#inputContainer not found");
const paginationTag = document.querySelector<HTMLElement>("#pagination");
if (!paginationTag) throw new Error("#pagination not found");
const prevButtonTag = document.querySelector<HTMLButtonElement>("#prevPage");
if (!prevButtonTag) throw new Error("#prevPage not found");
const nextButtonTag = document.querySelector<HTMLButtonElement>("#nextPage");
if (!nextButtonTag) throw new Error("#nextPage not found");
const pageLabelTag = document.querySelector<HTMLSpanElement>("#pageLabel");
if (!pageLabelTag) throw new Error("#pageLabel not found");
const favoritesButtonTag = document.querySelector<HTMLButtonElement>("#favoritesButton");
if (!favoritesButtonTag) throw new Error("#favoritesButton not found");
const randomButtonTag = document.querySelector<HTMLButtonElement>("#randomButton");
if (!randomButtonTag) throw new Error("#randomButton not found");

const input = inputTag;
const ul = ulTag;
const booksContainerWrapper = booksContainerWrapperTag
const booksContainer = booksContainerTag;
const inputContainer = inputContainerTag
const pagination = paginationTag;
const prevButton = prevButtonTag;
const nextButton = nextButtonTag;
const pageLabel = pageLabelTag;
const favoritesButton = favoritesButtonTag;
const randomButton = randomButtonTag;

export { input, ul, booksContainerWrapper, booksContainer, inputContainer, bookImgTag, pagination, prevButton, nextButton, pageLabel, favoritesButton, randomButton };
