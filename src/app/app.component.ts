import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,HeaderComponent,FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'cookspedia';

  constructor(private router:Router){

  }

  hideUpandDown(){
    let hidestatus:boolean=true
    const hiddenRoutes:any=["/log","/reg","/admin/userlist","/admin","/admin/recipelist","/admin/addrecipe","/admin/editrecipe",
      "/admin/downloads","/admin/requests"]
    return hiddenRoutes.includes(this.router.url)
    // hiddenRoutes.forEach((item:any)=>{
    //   console.log(this.router.url)
    //   if(item.includes(this.router.url)){
    //     hidestatus=true
    //   }
    //   else{
    //     hidestatus=false
    //   }
    // })
    // return hidestatus
  }
}
