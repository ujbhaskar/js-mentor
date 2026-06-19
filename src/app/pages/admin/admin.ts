import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { OpenAiService } from '../../services/openai';

@Component({
  selector: 'app-admin',
  imports: [CommonModule, FormsModule],
  templateUrl: './admin.html',
  styleUrl: './admin.scss',
})
export class Admin {
  challenge = {
    topic: '',
    difficulty: 'Easy',
    concepts: [] as string[]
  };

  availableConcepts = [
    'Create username password input fields, and do input validation, show error message if the input is empty. Password must be 6characters',
    'Add a sarch bar using debounce filter the list and highlight matched texts',
    'Use XMLHttpRequest to fetch data from https://jsonplaceholder.typicode.com/todos?_limit=20 and populate the result in a table'
  ];

  constructor(
    private openAiService: OpenAiService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.getAllGeneratedQuestions();
  }
  generatedQuestion: any;
  storedQuestions: any[] = [];
  async generateQuestion() {
  
    const response =
      await this.openAiService.generateChallenge(
        this.challenge.topic,
        this.challenge.difficulty,
        this.challenge.concepts
      );
  
    // setTimeout(()=>{
      this.generatedQuestion =
      JSON.parse(response);

      console.log('generatedQuestion: ', this.generatedQuestion);
      this.cdr.detectChanges();
    // });
  
  }
  toggleConcept(
    event: any,
    concept: string
  ) {
  
    if (event.target.checked) {
  
      this.challenge.concepts.push(
        concept
      );
  
    } else {
  
      this.challenge.concepts =
        this.challenge.concepts.filter(
          c => c !== concept
        );
  
    }
  
  }

  saveChallenge() {

    const challenges =
      JSON.parse(
        localStorage.getItem('challenges')
        || '[]'
      );
  
    challenges.push({
      id: crypto.randomUUID(),
      ...this.generatedQuestion
    });
  
    localStorage.setItem(
      'challenges',
      JSON.stringify(challenges)
    );

    this.clearGenerateQuestion();
    this.getAllGeneratedQuestions();
  }

  clearGenerateQuestion() {
    this.generatedQuestion = null;
  }

  getAllGeneratedQuestions() {
    this.storedQuestions = [...JSON.parse(localStorage.getItem('challenges') || '[]')];
  }

  deleteQuestion(id: string) {

    this.storedQuestions =
      this.storedQuestions.filter(
        q => q.id !== id
      );
  
    localStorage.setItem(
      'challenges',
      JSON.stringify(
        this.storedQuestions
      )
    );
  
  }

  selectedQuestion: any = null;

  editQuestion(question: any) {

    this.selectedQuestion =
      structuredClone(question);

  }

  updateQuestion() {

    const index =
      this.storedQuestions.findIndex(
        q =>
          q.id ===
          this.selectedQuestion.id
      );
  
    if (index !== -1) {
  
      this.storedQuestions[index] =
        structuredClone(
          this.selectedQuestion
        );
  
      localStorage.setItem(
        'challenges',
        JSON.stringify(
          this.storedQuestions
        )
      );
  
    }
  
  }
}
