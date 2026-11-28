import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import {
  CertificationInterestQuiz,
  type CertificationInterestQuizProps,
} from "./CertificationInterestQuiz";

/**
 * CertificationInterestQuiz walks a certification interest quiz one question at a time.
 * The title, each question, and the result come from the caller.
 */
const meta = {
  title: "organisms/CertificationInterestQuiz",
  component: CertificationInterestQuiz,
  tags: ["autodocs"],
} satisfies Meta<typeof CertificationInterestQuiz>;

export default meta;

type Story = StoryObj<typeof meta>;

function QuizDemo(props: CertificationInterestQuizProps) {
  const [done, setDone] = useState("");
  return (
    <div>
      <CertificationInterestQuiz
        {...props}
        onComplete={(answers) => {
          setDone(answers.map((answer) => answer.value).join(", "));
        }}
      />
      <p className="mt-2 text-sm text-foreground">{done}</p>
    </div>
  );
}

/** Spanish sample quiz. The result prints the chosen values. */
export const Default: Story = {
  args: {
    id: "quiz",
    title: "Tu interés",
    actionLabel: "Siguiente",
    finishLabel: "Ver el resultado",
    progressLabel: (current, total) => `Paso ${current} de ${total}`,
    resultTitle: "Listo",
    resultText: "Gracias. Esto es un ejemplo.",
    steps: [
      {
        id: "experience",
        question: "¿Cuánta experiencia tienes?",
        options: [
          { value: "lt-1", label: "Menos de un año" },
          { value: "gt-1", label: "Más de un año" },
        ],
      },
      {
        id: "aim",
        question: "¿Qué buscas?",
        options: [
          { value: "exam", label: "Preparar un examen" },
          { value: "chapter", label: "Conocer el capítulo" },
        ],
      },
    ],
  },
  render: (args) => <QuizDemo {...args} />,
};

/** English sample quiz with the same two questions. */
export const English: Story = {
  args: {
    id: "interest",
    title: "Your interest",
    actionLabel: "Next",
    finishLabel: "See the result",
    progressLabel: (current, total) => `Step ${current} of ${total}`,
    resultTitle: "Ready",
    resultText: "Thanks. This is a sample.",
    steps: [
      {
        id: "experience",
        question: "How much experience do you have?",
        options: [
          { value: "lt-1", label: "Less than a year" },
          { value: "gt-1", label: "More than a year" },
        ],
      },
      {
        id: "aim",
        question: "What are you looking for?",
        options: [
          { value: "exam", label: "Prepare for an exam" },
          { value: "chapter", label: "Meet the chapter" },
        ],
      },
    ],
  },
  render: (args) => <QuizDemo {...args} />,
};
