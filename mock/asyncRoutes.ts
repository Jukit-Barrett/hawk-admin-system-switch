// 模拟后端动态生成路由
import { defineFakeRoute } from "vite-plugin-fake-server/client";

/**
 * roles：页面级别权限，这里模拟二种 "admin"、"common"
 * admin：管理员角色
 * common：普通角色
 */
const permissionRouter = {
  path: "/permission",
  meta: {
    title: "权限管理",
    icon: "ep:lollipop",
    rank: 10
  },
  children: [
    {
      path: "/permission/page/index",
      name: "PermissionPage",
      meta: {
        title: "页面权限",
        roles: ["admin", "common"]
      }
    },
    {
      path: "/permission/button",
      meta: {
        title: "按钮权限",
        roles: ["admin", "common"]
      },
      children: [
        {
          path: "/permission/button/router",
          component: "permission/button/index",
          name: "PermissionButtonRouter",
          meta: {
            title: "路由返回按钮权限",
            auths: [
              "permission:btn:add",
              "permission:btn:edit",
              "permission:btn:delete"
            ]
          }
        },
        {
          path: "/permission/button/login",
          component: "permission/button/perms",
          name: "PermissionButtonLogin",
          meta: {
            title: "登录接口返回按钮权限"
          }
        }
      ]
    }
  ]
};

const mallRouter = {
  path: "/mall",
  meta: {
    title: "商城管理",
    icon: "ep:goods",
    rank: 10
  },
  children: [
    {
      path: "/mall/goods",
      name: "MallGoods",
      meta: { title: "商品管理" }
    },
    {
      path: "/mall/order",
      name: "MallOrder",
      meta: { title: "订单管理" }
    }
  ]
};

const crmRouter = {
  path: "/crm",
  meta: {
    title: "客户管理",
    icon: "ep:user",
    rank: 10
  },
  children: [
    {
      path: "/crm/customer",
      name: "CrmCustomer",
      meta: { title: "客户列表" }
    },
    {
      path: "/crm/follow",
      name: "CrmFollow",
      meta: { title: "跟进记录" }
    }
  ]
};

export default defineFakeRoute([
  {
    url: "/get-async-routes",
    method: "get",
    response: (req) => {
      const systemId = req.query.systemId || 'admin';
      let routes: any[] = [];
      if (systemId === 'admin') {
        routes = [permissionRouter];
      } else if (systemId === 'mall') {
        routes = [mallRouter];
      } else if (systemId === 'crm') {
        routes = [crmRouter];
      }

      return {
        success: true,
        data: routes
      };
    }
  }
]);
