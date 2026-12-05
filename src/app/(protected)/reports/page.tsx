import Button from "@/components/shared/button/button";
import PageHeader from "@/components/shared/page-header/page-header";

export default function ReportsPage() {
  return (
    <PageHeader
      title="Reports"
      description="Manage your workspace reports."
      action={
        <Button
          label="Add report"
          iconLeft="solar:add-circle-linear"
          disabled
          mobileHide
        />
      }
    />
  );
}
