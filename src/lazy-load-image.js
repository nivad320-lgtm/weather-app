const lazyLoadImage = (imgName, img) => {
    import(
    /* webpackMode: "lazy-once" */
    `./svg/${imgName}.svg`
)
.then((src) => {
    img.src = src.default;
})
.catch((error) => {
    console.log(error)
})
}

export default lazyLoadImage