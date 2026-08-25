<script setup>
import "@wangeditor/editor/dist/css/style.css"

defineOptions({ name: "wangeditor" })

const toolbarRef = ref(null)
const editorContainerRef = ref(null)
let editor = null
let toolbar = null

const valueHtml = ref("")
const { height: editorHeight } = useFitHeight({ target: editorContainerRef, bottomSpace: 34 })

onMounted(async () => {
    const { createEditor, createToolbar } = await import("@wangeditor/editor")

    editor = createEditor({
        selector: editorContainerRef.value,
        html: valueHtml.value,
        config: {
            placeholder: "请输入内容...",
            MENU_CONF: {
                uploadImage: {
                    customUpload(file, insertFn) {
                        const reader = new FileReader()

                        reader.onload = () => {
                            if (typeof reader.result === "string") insertFn(reader.result)
                        }

                        reader.onerror = () => console.error("图片读取失败")

                        reader.readAsDataURL(file)
                    }
                }
            },
            onChange: instance => (valueHtml.value = instance.getHtml())
        },
        mode: "default"
    })

    toolbar = createToolbar({ editor, selector: toolbarRef.value, config: {}, mode: "default" })
})

onBeforeUnmount(() => {
    toolbar?.destroy()
    editor?.destroy()
    toolbar = null
    editor = null
})
</script>

<template>
    <el-card class="m-3">
        <div class="editor-wrapper">
            <div ref="toolbarRef" class="editor-toolbar"></div>
            <div ref="editorContainerRef" class="editor-container"></div>
        </div>
    </el-card>
</template>

<style scoped>
.editor-wrapper {
    border: 1px solid #ccc;
}

.editor-toolbar {
    border-bottom: 1px solid #ccc;
}

.editor-container {
    height: v-bind(editorHeight);
    overflow-y: hidden;
}
</style>
