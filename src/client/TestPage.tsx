import { ChangeEvent, FC, useState, type KeyboardEvent } from "react";
import { trpc } from "./utils/trpc";

export const TestPage: FC = () => {
  const [value, setValue] = useState("");
  const trpcUtils = trpc.useUtils();

  const userCreator = trpc.user.create.useMutation({
    onSuccess: () => {
      trpcUtils.user.list.invalidate();
    },
  });
  const usersQuery = trpc.user.list.useQuery();

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  };

  const onSubmit = () => {
    userCreator.mutate({ name: value });
    setValue("");
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.code !== "Enter") return;
    onSubmit();
  };

  return (
    <pre>
      {usersQuery.data && usersQuery.data.length
        ? JSON.stringify(usersQuery.data, null, 2)
        : null}
      <br />
      <input value={value} onChange={handleChange} onKeyDown={onKeyDown} />
      <button onClick={onSubmit}>Create user</button>
    </pre>
  );
};
