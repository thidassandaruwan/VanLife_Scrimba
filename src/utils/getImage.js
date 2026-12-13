function getImage(filename){
    return new URL(`../assets/images/vanListingImages/${filename}`, import.meta.url).href;
}

export default getImage;