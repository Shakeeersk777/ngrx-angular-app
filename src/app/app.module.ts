import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import { StoreDevtoolsModule } from '@ngrx/store-devtools';
import { HttpClientModule } from '@angular/common/http';
import { SearchBarComponent } from './shared/search-bar/search-bar.component';
import { ReactiveFormsModule } from '@angular/forms';
import { CombilelatestSubjectFormComponent } from './shared/combilelatest-subject-form/combilelatest-subject-form.component';
import { ForkjoinWithApiComponent } from './shared/forkjoin-with-api/forkjoin-with-api.component';
import { RxjsCreationOperatorsComponent } from './shared/rxjs-creation-operators/rxjs-creation-operators.component';

@NgModule({
  declarations: [
    AppComponent,
    SearchBarComponent,
    CombilelatestSubjectFormComponent,
    ForkjoinWithApiComponent,
    RxjsCreationOperatorsComponent
  ],
  imports: [
    ReactiveFormsModule,
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    StoreModule.forRoot({}),
    EffectsModule.forRoot([]),
    StoreDevtoolsModule.instrument({
      maxAge: 25,
      logOnly: true
    })
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
