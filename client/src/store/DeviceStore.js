import {makeAutoObservable} from "mobx";

export default class DeviceStore {
    constructor() {
        this._types = [
            {id: 1, name: "Refrigerators"},
            {id: 2, name: "Smartphones"},
            {id: 3, name: "Tablets"}
        ]

        this._brands = [
            {id: 1, name: "Samsung"},
            {id: 2, name: "Apple"},
            {id: 3, name: "Lenovo"},
            {id: 4, name: "Asus"}
        ]

        this._devices = [
            {
                id: 1,
                name: "16 pro",
                price: 3999,
                rating: 5,
                img: "572fc0b3-5bd0-4f0f-9693-c661e324686a.jpg",
                typeId: 2,
                brandId: 2
            },
            {
                id: 2,
                name: "17 pro",
                price: 4999,
                rating: 5,
                img: "173c21d5-cce3-45e0-bab4-423ed53e1215.jpg",
                typeId: 2,
                brandId: 2
            },
            {
                id: 3,
                name: "s25 ultra",
                price: 3569,
                rating: 4,
                img: "b76b7fe3-fbc1-4fcb-b670-b5eda6084cb0.jpg",
                typeId: 2,
                brandId: 1
            },
            {
                id: 4,
                name: "3-Door French Door Refrigerator RF40 22 cu.ft.",
                price: 5599,
                rating: 4,
                img: "51988e31-1bdc-4048-89f4-c101d3f01fca.jpg",
                typeId: 1,
                brandId: 1
            }
        ]
        this._selectedType = {}
        this._selectedBrand = {}
        makeAutoObservable(this)
    }

    setSelectedBrands(brand) {
        this._selectedBrand = brand
    }

    get selectedBrand() {
        return this._selectedBrand
    }

    setSelectedTypes(type) {
        this._selectedType = type
    }

    get selectedType() {
        return this._selectedType
    }

    get types() {
        return this._types;
    }

    setTypes(types) {
        this._types = types;
    }

    get brands() {
        return this._brands;
    }

    setBrands(brands) {
        this._brands = brands;
    }

    get devices() {
        return this._devices;
    }

    setDevices(devices) {
        this._devices = devices;
    }
}