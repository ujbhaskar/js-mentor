import {
  AfterViewInit,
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
  selector: 'app-problems',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './problems.html',
  styleUrl: './problems.scss',
})
export class Problems
  implements OnInit, AfterViewInit, OnDestroy {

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
<h1>Hello World</h1>

<button id="btn">
  Click Me
</button>

<div id="output"></div>
`;

  cssCode = `
h1 {
  color: orange;
}

button {
  padding: 10px;
}
`;

  jsCode = `
document
  .getElementById('btn')
  .addEventListener('click', () => {

    console.log('Button clicked');

    document
      .getElementById('output')
      .innerHTML =
      '<h3>Success</h3>';

  });
`;

  question: Question = {
    id: '1',
    title: 'Fetch Users',
    description:
      'Use XMLHttpRequest to fetch users and display them in a table.'
  };

  constructor(private openAiService: OpenAiService) {}

  async generateChallenge() {
    const response = '';
      // await this.openAiService.generateQuestion(this.requirement);
  
    console.log(response);
  
  }

  ngOnInit(): void {

    window.addEventListener(
      'message',
      (event) => {

        if (event.data.type === 'console') {
          this.logs.push(event.data.message);
        }

        if (event.data.type === 'error') {
          this.logs.push(
            `❌ ${event.data.message}`
          );
        }
      }
    );
  }

  async ngAfterViewInit(): Promise<void> {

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

}