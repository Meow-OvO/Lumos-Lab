import { fakerZH_CN as faker } from "@faker-js/faker"

export interface CrudItem {
    id: number
    title: string
    content: string
    type: "notice" | "article" | "question"
}

const types: CrudItem["type"][] = ["notice", "article", "question"]

const createMockList = () =>
    Array.from({ length: 36 }, (_, index) => ({
        id: index + 1,
        title: faker.hacker.phrase(),
        content: faker.commerce.productDescription(),
        type: types[index % types.length]
    }))

export const useCrudStore = defineStore(
    "crudStore",
    () => {
        const list = ref<CrudItem[]>([])

        const findById = (id: number) => list.value.find(item => item.id === id)

        const add = (data: Omit<CrudItem, "id">) => {
            const id = list.value.reduce((max, item) => (item.id > max ? item.id : max), 0) + 1
            list.value.unshift({ ...data, id })
        }

        const update = (id: number, data: Omit<CrudItem, "id">) => {
            const target = findById(id)
            if (target) Object.assign(target, data)
        }

        const remove = (id: number) => {
            list.value = list.value.filter(item => item.id !== id)
        }

        if (!list.value.length) list.value = createMockList()

        return { list, findById, add, update, remove }
    },
    { persist: true }
)
