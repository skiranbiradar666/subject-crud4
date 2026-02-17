import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { PostService } from '../../services/post.service';
import { Ipost } from '../../model/posts';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit {

   isInEditMode : boolean = false
  postId !: string

  postForm !: FormGroup

  constructor(private _postService : PostService) { }

  ngOnInit(): void {
    this.createPostForm()

    this._postService.editPostSubObs$
        .subscribe(post =>{
          if(post){
            this.postId = post.id
            this.isInEditMode = true
            this.postForm.patchValue(post)
          }
        })
  }

  createPostForm(){
    this.postForm = new FormGroup({
      title : new FormControl(null, [Validators.required]),
      content : new FormControl(null, [Validators.required]),
      userId : new FormControl(null, [Validators.required])
    })
  }

  onPostAdd(){

    if(this.postForm.valid){
      let postObj : Ipost = this.postForm.value

      this._postService.createPost(postObj)
          .subscribe({
            next : data =>{
              console.log(data)
              this.postForm.reset()
              this._postService.setNewPost({...postObj, id : data.name})
            },
            error : err =>{
              console.log(err)
            }
          })
    }

  }

 onPostUpdate(){

  if(this.postForm.valid){
    let updateObj : Ipost = {...this.postForm.value, id : this.postId}

    this._postService.updatePost(updateObj)
          .subscribe({
            next : data =>{
              console.log(data)
              this._postService.setUpdatePost(data)
              this.postForm.reset()
              this.isInEditMode = false
            },
            error : err =>{
              console.log(err)
            }
          })
  }

 }


}
