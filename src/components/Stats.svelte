<script lang="ts">
    type Props = {
        time: string;
    };

    const { time }: Props = $props();
</script>

<svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    style="width: 100%;"
    height="auto"
    preserveAspectRatio="none"
>
    <foreignObject width="100%" height="100%">
        <div xmlns="http://www.w3.org/1999/xhtml">
            <style>
                .container {
                    font-family: "monospace";
                    container-type: inline-size;
                    width: 100%;
                    background-color: oklch(0.205 0 0);
                    border: 4px solid oklch(0.371 0 0);
                    padding: 16px;
                    color: oklch(0.97 0 0);
                    height: 120px;
                    box-sizing: border-box;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                @container (width > 750px) {
                    .text {
                        font-size: 1.5em;
                        color: oklch(0.705 0.213 47.604);
                    }
                }
            </style>
            <div class="container">
                <div class="box">
                    <p class="text">{time}</p>
                </div>
            </div>
        </div>
    </foreignObject>
</svg>
