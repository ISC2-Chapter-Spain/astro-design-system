import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import {
  CertificationInterestQuiz,
  type CertificationInterestQuizProps,
} from "./CertificationInterestQuiz";
import type { CertificationInterestStep } from "./types";

const spanishSteps: readonly CertificationInterestStep[] = [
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
];

const englishSteps: readonly CertificationInterestStep[] = [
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
];

/** Playground knobs; steps stay a fixed fixture. */
type CertificationInterestQuizPlaygroundArgs = {
  title: string;
  actionLabel: string;
  finishLabel: string;
  resultTitle: string;
  resultText: string;
};

/**
 * CertificationInterestQuiz walks a certification interest quiz one question at a time.
 * The title, each question, and the result come from the caller.
 */
const meta = {
  title: "organisms/CertificationInterestQuiz",
  component: CertificationInterestQuiz,
  tags: ["autodocs"],
  args: {
    title: "Tu interés",
    actionLabel: "Siguiente",
    finishLabel: "Ver el resultado",
    resultTitle: "Listo",
    resultText: "Gracias. Esto es un ejemplo.",
  },
  argTypes: {
    title: {
      control: "text",
      description: "Section title",
    },
    actionLabel: {
      control: "text",
      description: "Continue button text",
    },
    finishLabel: {
      control: "text",
      description: "Last-step button text",
    },
    resultTitle: {
      control: "text",
      description: "Heading shown after the last answer",
    },
    resultText: {
      control: "text",
      description: "Text shown after the last answer",
    },
  },
  parameters: {
    controls: {
      include: [
        "title",
        "actionLabel",
        "finishLabel",
        "resultTitle",
        "resultText",
      ],
    },
  },
} satisfies Meta<CertificationInterestQuizPlaygroundArgs>;

export default meta;

type Story = StoryObj<CertificationInterestQuizPlaygroundArgs>;

/** Args-driven playground for Controls. Galleries below keep their own fixtures. */
export const Playground: Story = {
  render: ({ title, actionLabel, finishLabel, resultTitle, resultText }) => (
    <CertificationInterestQuiz
      title={title}
      actionLabel={actionLabel}
      finishLabel={finishLabel}
      resultTitle={resultTitle}
      resultText={resultText}
      progressLabel={(current, total) => `Paso ${current} de ${total}`}
      steps={spanishSteps}
    />
  ),
};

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
  render: () => (
    <QuizDemo
      id="quiz"
      title="Tu interés"
      actionLabel="Siguiente"
      finishLabel="Ver el resultado"
      progressLabel={(current, total) => `Paso ${current} de ${total}`}
      resultTitle="Listo"
      resultText="Gracias. Esto es un ejemplo."
      steps={spanishSteps}
    />
  ),
};

/** English sample quiz with the same two questions. */
export const English: Story = {
  render: () => (
    <QuizDemo
      id="interest"
      title="Your interest"
      actionLabel="Next"
      finishLabel="See the result"
      progressLabel={(current, total) => `Step ${current} of ${total}`}
      resultTitle="Ready"
      resultText="Thanks. This is a sample."
      steps={englishSteps}
    />
  ),
};
