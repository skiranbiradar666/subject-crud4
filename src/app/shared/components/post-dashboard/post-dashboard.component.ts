import { Component, OnInit } from '@angular/core';
import { PostService } from '../../services/post.service';
import { Ipost } from '../../model/posts';

@Component({
  selector: 'app-post-dashboard',
  templateUrl: './post-dashboard.component.html',
  styleUrls: ['./post-dashboard.component.scss']
})
export class PostDashboardComponent implements OnInit {

   constructor(private _postService : PostService) { }

  postArrr : Array<Ipost> = []

  ngOnInit(): void {
    this.fetchAllPosts()

    this._postService.newPostSubObs$
          .subscribe({
            next : data =>{
              this.postArrr.unshift(data)
            },
            error : err =>{
              console.log(err)
            }
          })

    this._postService.removePostSubObs$
            .subscribe(id =>{
              let getIndex = this.postArrr.findIndex(r => r.id === id)
              this.postArrr.splice(getIndex, 1)
            })
    
    this._postService.updatePostSubObs$
              .subscribe(post =>{
                let getIndex = this.postArrr.findIndex(p => p.id === post.id)
                this.postArrr[getIndex] = post
              })
  }

  fetchAllPosts(){

    this._postService.fetchPosts()
          .subscribe({
            next : data =>{
              this.postArrr = data
              console.log(data)
            },
            error : err =>{
              console.log(err)
            }
          })

  }


}
