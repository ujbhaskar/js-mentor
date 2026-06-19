import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  ViewChild
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import loader from '@monaco-editor/loader';
import { OpenAiService } from '../../services/openai';

export interface Question {
  id: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-practice',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './practice.html',
  styleUrl: './practice.scss'
})
export class Practice
  implements OnInit, AfterViewInit, OnDestroy {

  questions: any[] = [];
  selectedQuestionId = '';
  review: any = null;
  question: any = null;

  @ViewChild('htmlEditor')
  htmlEditor!: ElementRef<HTMLDivElement>;

  @ViewChild('cssEditor')
  cssEditor!: ElementRef<HTMLDivElement>;

  @ViewChild('jsEditor')
  jsEditor!: ElementRef<HTMLDivElement>;

  @ViewChild('previewFrame')
  previewFrame!: ElementRef<HTMLIFrameElement>;

  logs: string[] = [];
  requirement = 'Add a search bar and highlight matching text in a UL LI';
  htmlEditorInstance: any;
  cssEditorInstance: any;
  jsEditorInstance: any;

  htmlCode = `
    <h1 id="hello">Hello, World!</h1>
    <button id="btn">
      Hide
    </button>
  `;

  cssCode = '';

  jsCode = `
    const hello = document.getElementById('hello');
    const btn = document.getElementById('btn');

    btn.addEventListener('click', () => {
      const isHelloHidden = hello.style.display === 'none';

      if (isHelloHidden) {
        hello.style.display = 'block';
        btn.textContent = 'Hide';
      } else {
        hello.style.display = 'none';
        btn.textContent = 'Show';
      }
    });`;


  constructor(private openAiService: OpenAiService,
    private cdr: ChangeDetectorRef) {}

  async generateChallenge() {
    const response = '';
      // await this.openAiService.generateQuestion(this.requirement);
  
    console.log(response);
  
  }
  loadQuestion() {

    this.question =
      this.questions.find(
        q =>
          q.id ===
          this.selectedQuestionId
      );
  
  }
  loadRandomQuestion() {

    if (!this.questions.length) {
      return;
    }
  
    const randomIndex =
      Math.floor(
        Math.random() *
        this.questions.length
      );
  
    this.question =
      this.questions[randomIndex];
  
    this.selectedQuestionId =
      this.question.id;
  
  }
  // async submitSolution() {

  //   const payload = {
  
  //     challenge:
  //       this.question,
  
  //     html:
  //       this.htmlEditorInstance.getValue(),
  
  //     css:
  //       this.cssEditorInstance.getValue(),
  
  //     javascript:
  //       this.jsEditorInstance.getValue()
  
  //   };
  
  //   console.log(payload);
  
  //   /*
  //   const response =
  //     await this.openAiService
  //       .reviewSolution(payload);
  
  //   this.review =
  //     JSON.parse(response);
  //   */
  
  // }
  ngOnInit(): void {

    this.questions =
      JSON.parse(
        localStorage.getItem('challenges')
        || '[]'
      );
  
    if (this.questions.length) {
  
      this.question =
        this.questions[0];
  
      this.selectedQuestionId =
        this.question.id;
  
    }
  
    window.addEventListener(
      'message',
      (event) => {
  
        if (event.data.type === 'console') {
  
          this.logs.push(
            event.data.message
          );
  
        }
  
        if (event.data.type === 'error') {
  
          this.logs.push(
            `❌ ${event.data.message}`
          );
  
        }
  
      }
    );
  
  }
  async configureEditors() {
    const monaco = await loader.init();
    this.htmlEditorInstance = monaco.editor.create(
      this.htmlEditor.nativeElement,
      {
        value: this.htmlCode,
        language: 'html',
        theme: 'vs-dark',
        automaticLayout: true,
        minimap: {
          enabled: false
        },
        scrollbar: {
          alwaysConsumeMouseWheel: true
        }
      }
    );

    this.cssEditorInstance =
      monaco.editor.create(
        this.cssEditor.nativeElement,
        {
          value: this.cssCode,
          language: 'css',
          theme: 'vs-dark',
          automaticLayout: true,
          minimap: {
            enabled: false
          }
        }
      );

    this.jsEditorInstance =
      monaco.editor.create(
        this.jsEditor.nativeElement,
        {
          value: this.jsCode,
          language: 'javascript',
          theme: 'vs-dark',
          automaticLayout: true,
          minimap: {
            enabled: false
          }
        }
      );


    this.attachFocusHandlers(this.htmlEditorInstance);
    this.attachFocusHandlers(this.cssEditorInstance);
    this.attachFocusHandlers(this.jsEditorInstance);
  }

  async ngAfterViewInit(): Promise<void> {
  }

  runCode(): void {

    this.logs = [];

    const html =
      this.htmlEditorInstance.getValue();

    const css =
      this.cssEditorInstance.getValue();

    const js =
      this.jsEditorInstance.getValue();

    const documentContent = `
      <html>

        <head>

          <style>
            ${css}
          </style>

        </head>

        <body>

          ${html}

          <script>

            const originalLog =
              console.log;

            console.log =
              (...args) => {

              parent.postMessage(
              {
                type: 'console',
                message: args.join(' ')
              },
              '*');

              originalLog.apply(
                console,
                args
              );
            };

            window.onerror =
              function(message) {

              parent.postMessage(
              {
                type: 'error',
                message
              },
              '*');
            };

            ${js}

          <\/script>

        </body>

      </html>
    `;

    this.previewFrame
      .nativeElement
      .srcdoc = documentContent;

  }

  private attachFocusHandlers(editor: any) {

    editor.onDidFocusEditorText(() => {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    });
  
    editor.onDidBlurEditorText(() => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    });
  
  }

  ngOnDestroy(): void {

    this.htmlEditorInstance?.dispose();
    this.cssEditorInstance?.dispose();
    this.jsEditorInstance?.dispose();

  }

  isReviewing = false;
  async submitSolution() {

    try {
  
      this.isReviewing = true;
  
      const payload = {
  
        challenge:
          this.question,
  
        html:
          this.htmlEditorInstance.getValue(),
  
        css:
          this.cssEditorInstance.getValue(),
  
        javascript:
          this.jsEditorInstance.getValue()
  
      };
  
      const response =
        await this.openAiService
          .reviewSolution(payload);
  
      this.review =
        JSON.parse(response);
      console.log(this.review);
      this.cdr.detectChanges();
  
    }
    catch(error) {
  
      console.error(error);
  
    }
    finally {
  
      this.isReviewing = false;
  
    }
  
  }
  challengeStarted = false;
  startChallenge() {
    this.challengeStarted = true;
    setTimeout(()=>{
      this.configureEditors();
    },200);
  }
}