"use strict";

//Function to check if user answers are correct
function isAnswerCorrect(question, userAnswer) {
    return question.correctAnswer === userAnswer.answer;  
}
 
//Function to count correct userAnswers and return the number
function countCorrectAnswers(questions, userAnswers) {
//     let totalCorrectAnswer = 0;
//    for (let i = 0; i < questions.length; i++) {
//     for (let j = 0; j < userAnswers.length; j++) {
//         if (questions[i].id === userAnswers[j].questionId
//              && isAnswerCorrect(questions[i], userAnswers[j])) {
//                 totalCorrectAnswer++;
//             }
//     }
//    }
//     return totalCorrectAnswer;

    //giving an initial value
    const initialValue = 0;

    //Run a reducer callback function on questions and return a single value.
    return questions.reduce((count, question) => {
        
        //Match user question id to original question id.
        const userAnswer = userAnswers.find(answer =>
            answer.questionId === question.id
        );

        //increment the count if user question id == original question id
        // and isCorrectAnswer == true.
        if (userAnswer && isAnswerCorrect(question, userAnswer)) {
            return count + 1;
        }

        return count;

    }, initialValue);
    
}

//Function to calculate the percentage score
function calculatePercentage(correctCount, totalQuestions) {
    if (totalQuestions === 0) {
        return 0;
    } else {
        return (correctCount / totalQuestions) * 100;
    }
}

//Function to give a message based on the percentage
function getResultMessage(percentage) {
    if (percentage >= 70) {
        return "You passed";
    } else {
        return "Keep practicing";
    }
}

//Function to create a quiz result
function createQuizResult(questions, userAnswers) {
    const correctCount = countCorrectAnswers(questions, userAnswers);
    const totalQuestions = questions.length;
    const percentage = calculatePercentage(correctCount, totalQuestions);

    return {
        correctCount: correctCount,
        totalQuestions: totalQuestions,
        percentage: percentage,
        message: getResultMessage(percentage)
    }
}
//Sample checks

const questions = [  
{ id: 1, correctAnswer: 'B' },  
{ id: 2, correctAnswer: 'A' },  
{ id: 3, correctAnswer: 'D' },  
{ id: 4, correctAnswer: 'C' }
];
const userAnswers = [
{ questionId: 1, answer: 'B' },  
{ questionId: 2, answer: 'C' },  
{ questionId: 3, answer: 'D' },  
{ questionId: 4, answer: 'C' }
];
console.log(createQuizResult(questions, userAnswers));
console.log(countCorrectAnswers(questions, userAnswers));
console.log(calculatePercentage(3, questions.length));
const partialAnswers = [{ questionId: 1, answer: 'B' }];
console.log(createQuizResult(questions, partialAnswers));