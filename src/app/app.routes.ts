import {Routes} from "@angular/router";
import {UserTasksComponent, resolveUserName} from "./users/user-tasks/user-tasks.component";
import {NoTaskComponent} from "./tasks/no-task/no-task.component";
import {NotFoundComponent} from "./not-found/not-found.component";
import {userTasksRoutes} from "./users/user.routes";

export const routes: Routes = [
  {
    path: "",
    component: NoTaskComponent
  },
  {
    path: 'users/:userId',
    component: UserTasksComponent,
    children:  userTasksRoutes,
    resolve: {
      userName: resolveUserName
    },
    data:{
      routeMessage:'Harshal is passing the Route Data'
    }
  },
  {
    path: '**',
    component: NotFoundComponent
  }
]
