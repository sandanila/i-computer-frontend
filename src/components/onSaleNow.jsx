import ProductCard from "./productCard";

export default function OnSaleNow() {
    return (
        <div>
            <h1>On Sale Now!</h1>
            <ProductCard 
                name="Macbook Air"
                image="https://cdn-images-1.medium.com/max/500/1*TYMKEhU1JSCRBClgjXbplw.jpeg"
                price="$999"
            />
        
            <ProductCard
                name="iPhone"
                image="https://tse1.mm.bing.net/th/id/OIP.ilFl57h_0q4Eg7mQAVD-8QHaJP?rs=1&pid=ImgDetMain&o=7&rm=3"
                price="$799"
            />

            <ProductCard
                name="Shoes"
                image="https://th.bing.com/th/id/R.1cbab8cdc415a14d89e3e19ee5eae5d6?rik=ZP%2fBPcLBSPw16g&pid=ImgRaw&r=0"
                price="$199"
            />
        </div>
    )
}