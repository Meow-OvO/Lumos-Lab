# Lumos Lab

> 通用型的前端启动模板（pc），尽可能不做，少做限制，通过更通用的，流行的，健壮的技术选型与开发约定，使其能够尽可能长久的为更多的业务场景提供启动支持

## 推荐的使用方式

- 克隆后清理 `app/router.options.ts` 中的路由定义，即可开始开发，在开发过程中按需参考或删除
- 目录和 package.json 当中有很多冗余, 但是得益于 tree-shaking, 路由懒加载和极度克制的全局功能影响, 冗余内容几乎不会影响构建产物, 所以即使项目存在一些冗余代码, 也不需要刻意清理

## 功能

- 页面目录统一使用 `app/views/**`，替代默认的 `app/pages/**`
- 采用手动路由配置，关闭自动路由生成; 放弃nuxt的自动路由会失去很多nuxt特性和方便的调用方式, 比如自动生成的component name, route path等, 但是在业务不断发展的长远考虑下, 手动路由仍然是维持目录干净, 功能点分离的更优选择, 如果需要使用自动路由, 可以删除`router.options`, 并将页面写在`page`文件夹中
- 通过 `lo_*` 的方式调用 lodash，支持树摇，需要在配置文件声明用到的方法
- 隐藏服务启动时终端二维码展示，新增 host 启动参数
- 增加 HTTPS 服务启动脚本，满足特殊功能调试需求
- 可以在 `app/plugins/element-plus.client.js` 修改 element-plus 默认配置
- 经实测, nuxt devtool 会拖慢项目启动, 如果不需要使用可以在配置文件关闭

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务
npm dev

# 启动 https 开发服务
npm dev:https

# 构建生产版本
npm build
```

## License

MIT
