import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { map, Observable, Subject } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Ipost } from '../model/posts';

@Injectable({
  providedIn: 'root'
})
export class PostService {

  Base_Url : string = environment.Base_Url

  Post_Url : string = `${this.Base_Url}/posts.json`

  constructor(private _http : HttpClient,
    private _snackbar : MatSnackBar
  ) { }

  private newPostSub$ : Subject<Ipost> = new Subject<Ipost>()
  newPostSubObs$ : Observable<Ipost> = this.newPostSub$.asObservable()
  private removePostSub$ : Subject<string> = new Subject<string>()
  removePostSubObs$ : Observable<string> = this.removePostSub$.asObservable()
   private editPostSub$ : Subject<Ipost> = new Subject<Ipost>()
  editPostSubObs$ : Observable<Ipost> = this.editPostSub$.asObservable()
   private updatePostSub$ : Subject<Ipost> = new Subject<Ipost>()
  updatePostSubObs$ : Observable<Ipost> = this.updatePostSub$.asObservable()
  fetchPosts() : Observable<any>{

    return this._http.get<any>(this.Post_Url)
            .pipe(
              map(obj =>{
                let postArr : Array<Ipost> = []
                for(const key in obj){
                  postArr.push({...obj[key], id : key})
                }
                return postArr
              })
              
            )

  }

  setNewPost(newPost : Ipost){
    this.newPostSub$.next(newPost)
  }

  setRemovePost(id : string){
    this.removePostSub$.next(id)
  }

  setEditPost(post : Ipost){
    this.editPostSub$.next(post)
  }

  setUpdatePost(post : Ipost){
    this.updatePostSub$.next(post)
  }

   createPost(post : Ipost) : Observable<{name : string}>{

    this._snackbar.open('New Post Added Successfully !', 'close', {
      horizontalPosition : 'center',
      verticalPosition : 'top',
      duration : 3000
    })

    return this._http.post<any>(this.Post_Url, post)
  }

  removePost(id : string){
    let Remove_Url = `${this.Base_Url}/posts/${id}.json`

     this._snackbar.open('The Post is Removed Successfully !', 'close', {
      horizontalPosition : 'center',
      verticalPosition : 'top',
      duration : 3000
    })

    return this._http.delete(Remove_Url)

  }

  updatePost(post : Ipost) : Observable<Ipost>{
    let Update_Url = `${this.Base_Url}/posts/${post.id}.json`

     this._snackbar.open('The Post is Updated Successfully !', 'close', {
      horizontalPosition : 'center',
      verticalPosition : 'top',
      duration : 3000
    })

    return this._http.patch<Ipost>(Update_Url, post)
  }


}
