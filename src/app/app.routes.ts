
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UserDetailComponent } from './user-detail/user-detail.component';
import { LoginComponent } from './login/login.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { FormDetailsComponent } from './form-details/form-details.component';
import { TableList2Component } from './table-list2/table-list2.component';
import { AdjDashboardComponent } from './adj-dashboard/adj-dashboard.component';
import { ViewCustomerComponent } from './view-customer/view-customer.component';
import { PlanComponent } from './plan/plan.component';
import { FnolFormComponent } from './component/FNOL/fnol-form/fnol-form.component';
import { TableList2Component2 } from './table-list2 copy/table-list2.component';
import { DetailsAdjComponent } from './details-adj/details-adj.component';
export const routes: Routes = [
    {path:'table-list2',component:TableList2Component},
    {path:'forms',component:UserDetailComponent},
    {path:'dashboard',component:DashboardComponent},
    {path:'adj-dashboard',component:AdjDashboardComponent},
    {path:'form-details',component:FormDetailsComponent},
    {path:'view-customer',component:ViewCustomerComponent},
   
    {path:'plan',component:PlanComponent},
    {path:'',component:LoginComponent},
    {path:'adjuster-table' , component :TableList2Component2},
    {path:'detail-adj/:id',component:DetailsAdjComponent},
        {path:'fnol',component:FnolFormComponent},
        {
            
          path: 'user-profile',
          loadComponent: () => import('./component/USER/user-profile/user-profile.component').then(m => m.UserProfileComponent),
          children: [
            {
              path: 'help-support',
              loadComponent: () => import('./component/USER/help-support/help-support.component').then(m => m.HelpSupportComponent)
            },
            {
              path: 'personal-details',
              loadComponent: () => import('./component/USER/personal-details/personal-details.component').then(m => m.PersonalDetailsComponent)
            }
          ]
        },
        { path: '**', redirectTo: 'user-profile' }
          
];


