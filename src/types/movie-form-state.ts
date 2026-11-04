//The Server Action can return validation errors to the form.
//pass validation errors and success messages back from a server-side Server Action
//to a client-side form using React's useActionState hook.

export type MovieFormState = {
  errors?: {
    title?: string[];
    director?: string[];
    cast?: string[];
    releaseYear?: string[];
    durationMinutes?: string[];
    genres?: string[];
    status?: string[];
    timesWatched?: string[];
    rating?: string[];
    notes?: string[];
    posterPath?: string[];
  };
  message?: string;
  values?: {
    title?: string;
    director?: string;
    cast?: string;
    releaseYear?: string;
    durationMinutes?: string;
    status?: string;
    timesWatched?: string;
    rating?: string;
    notes?: string;
    posterPath?: string;
  };

  submissionId?: number;
};
