import { Component, Input, OnInit } from '@angular/core';
import { Ipost } from '../../model/posts';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { PostService } from '../../services/post.service';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss']
})
export class PostCardComponent implements OnInit {

   @Input() postArr !: Array<Ipost>

  constructor(private _matDialog : MatDialog,
    private _postService : PostService
  ) { }

  ngOnInit(): void {
  }

  trackByPostId(index: number, post: Ipost): string {
  return post.id;
}


  onRemove(id : string){
    let matConfig = new MatDialogConfig()
      matConfig.width = "400px"
      matConfig.data = `Are you sure want to Remove Post  with id <strong>${id}</strong ? ?`

      this._matDialog.open(GetConfirmComponent, matConfig)
          .afterClosed()
              .subscribe(res =>{
                if(res){
                    this._postService.removePost(id)
                        .subscribe({
                          next : data =>{
                            console.log(data)
                            this._postService.setRemovePost(id)
                          },
                          error : err =>{
                            console.log(err)
                          }
                        })
                }
              })
  }

  onEdit(post : Ipost){
    this._postService.setEditPost(post)
  }

}
